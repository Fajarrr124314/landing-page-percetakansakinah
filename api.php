<?php

declare(strict_types=1);

define('SAKINAH_LP_API', true);

// Security headers for every API response
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('Referrer-Policy: strict-origin-when-cross-origin');

// Hardened session configuration
$isHttps = (! empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
    || (($_SERVER['SERVER_PORT'] ?? null) === '443')
    || (strtolower((string) ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '')) === 'https');

ini_set('session.use_strict_mode', '1');
ini_set('session.use_only_cookies', '1');
session_name('SAKINAH_LP_SID');
session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/',
    'httponly' => true,
    'samesite' => 'Strict',
    'secure' => $isHttps,
]);
session_start();

const DATA_DIR = __DIR__.'/data';
const CATALOG_FILE = DATA_DIR.'/catalog.json';
const AUTH_FILE = DATA_DIR.'/auth.php';
const RATELIMIT_FILE = DATA_DIR.'/ratelimit.php';
const UPLOAD_DIR = __DIR__.'/assets/images/uploads';
const UPLOAD_REL_PREFIX = 'assets/images/uploads/';
const SESSION_IDLE_SECONDS = 7200; // 2 hours
const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_WINDOW_SECONDS = 900; // 15 minutes
const MAX_UPLOAD_BYTES = 3145728; // 3 MB

function jsonOut(array $payload, int $status = 200): never
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function readCatalog(): array
{
    if (! is_file(CATALOG_FILE)) {
        return [];
    }
    $raw = file_get_contents(CATALOG_FILE);
    $decoded = is_string($raw) ? json_decode($raw, true) : null;

    return is_array($decoded) ? array_values($decoded) : [];
}

function writeCatalog(array $items): bool
{
    if (! is_dir(DATA_DIR)) {
        mkdir(DATA_DIR, 0755, true);
    }
    $encoded = json_encode(array_values($items), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($encoded === false) {
        return false;
    }

    return file_put_contents(CATALOG_FILE, $encoded, LOCK_EX) !== false;
}

function readAuth(): array
{
    if (! is_file(AUTH_FILE)) {
        jsonOut(['ok' => false, 'message' => 'Konfigurasi autentikasi server tidak ditemukan.'], 500);
    }
    $data = include AUTH_FILE;

    return is_array($data) ? $data : [];
}

function writeAuth(array $data): bool
{
    $export = "<?php\ndefined('SAKINAH_LP_API') || exit;\nreturn ".var_export($data, true).";\n";

    return file_put_contents(AUTH_FILE, $export, LOCK_EX) !== false;
}

function clientIpHash(): string
{
    $ip = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');

    return hash('sha256', $ip.'|sakinah_lp');
}

function readRateLimit(): array
{
    if (! is_file(RATELIMIT_FILE)) {
        return [];
    }
    $data = include RATELIMIT_FILE;

    return is_array($data) ? $data : [];
}

function writeRateLimit(array $data): void
{
    $export = "<?php\ndefined('SAKINAH_LP_API') || exit;\nreturn ".var_export($data, true).";\n";
    file_put_contents(RATELIMIT_FILE, $export, LOCK_EX);
}

function checkRateLimit(): void
{
    $now = time();
    $key = clientIpHash();
    $records = readRateLimit();
    $attempts = array_values(array_filter(
        $records[$key] ?? [],
        fn ($ts) => is_int($ts) && ($now - $ts) < LOCKOUT_WINDOW_SECONDS
    ));

    if (count($attempts) >= MAX_LOGIN_ATTEMPTS) {
        $oldest = min($attempts);
        $waitMinutes = max(1, (int) ceil(($oldest + LOCKOUT_WINDOW_SECONDS - $now) / 60));
        jsonOut([
            'ok' => false,
            'message' => "Terlalu banyak percobaan login gagal. Coba lagi dalam {$waitMinutes} menit.",
        ], 429);
    }
}

function recordFailedLogin(): void
{
    $now = time();
    $key = clientIpHash();
    $records = readRateLimit();
    // Prune stale IPs
    foreach ($records as $k => $list) {
        $filtered = array_values(array_filter(
            is_array($list) ? $list : [],
            fn ($ts) => is_int($ts) && ($now - $ts) < LOCKOUT_WINDOW_SECONDS
        ));
        if ($filtered === []) {
            unset($records[$k]);
        } else {
            $records[$k] = $filtered;
        }
    }
    $records[$key][] = $now;
    writeRateLimit($records);
}

function clearFailedLogins(): void
{
    $key = clientIpHash();
    $records = readRateLimit();
    if (isset($records[$key])) {
        unset($records[$key]);
        writeRateLimit($records);
    }
}

function isAdminAuthenticated(): bool
{
    if (empty($_SESSION['sakinah_admin'])) {
        return false;
    }
    $lastActive = (int) ($_SESSION['sakinah_last_active'] ?? 0);
    if ($lastActive <= 0 || (time() - $lastActive) > SESSION_IDLE_SECONDS) {
        $_SESSION = [];

        return false;
    }
    $_SESSION['sakinah_last_active'] = time();

    return true;
}

function ensureAdminAndCsrf(): void
{
    if (! isAdminAuthenticated()) {
        jsonOut(['ok' => false, 'message' => 'Sesi admin belum aktif atau sudah berakhir.'], 401);
    }

    $headerToken = (string) ($_SERVER['HTTP_X_CSRF_TOKEN'] ?? '');
    $postToken = (string) ($_POST['csrf_token'] ?? '');
    $supplied = $headerToken !== '' ? $headerToken : $postToken;
    $expected = (string) ($_SESSION['sakinah_csrf'] ?? '');

    if ($expected === '' || $supplied === '' || ! hash_equals($expected, $supplied)) {
        jsonOut(['ok' => false, 'message' => 'Token keamanan tidak valid. Muat ulang halaman dan coba lagi.'], 403);
    }
}

function getJsonBody(): array
{
    $raw = file_get_contents('php://input');
    if (! is_string($raw) || trim($raw) === '') {
        return [];
    }
    $decoded = json_decode($raw, true);

    return is_array($decoded) ? $decoded : [];
}

function cleanText(mixed $val, int $maxLen): string
{
    $str = trim((string) $val);
    $str = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $str) ?? '';
    if (mb_strlen($str) > $maxLen) {
        $str = mb_substr($str, 0, $maxLen);
    }

    return $str;
}

function sanitizeImagePath(string $path): string
{
    $path = str_replace('\\', '/', trim($path));
    if (str_contains($path, '..') || str_contains($path, "\0")) {
        return 'assets/images/hero-pro.jpg';
    }
    if (! preg_match('#^assets/images/[a-zA-Z0-9_./-]+$#', $path)) {
        return 'assets/images/hero-pro.jpg';
    }

    return $path;
}

/**
 * Validates and re-encodes an uploaded image using GD to strip any metadata or malicious payloads.
 */
function processUploadedImage(array $file): string
{
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
        jsonOut(['ok' => false, 'message' => 'Gagal mengunggah gambar (error code '.$file['error'].').'], 422);
    }
    if (($file['size'] ?? 0) <= 0 || ($file['size'] ?? 0) > MAX_UPLOAD_BYTES) {
        jsonOut(['ok' => false, 'message' => 'Ukuran gambar maksimal 3 MB.'], 422);
    }
    $tmpPath = (string) ($file['tmp_name'] ?? '');
    if ($tmpPath === '' || ! is_uploaded_file($tmpPath)) {
        jsonOut(['ok' => false, 'message' => 'File upload tidak valid.'], 422);
    }

    $finfo = finfo_open(FILEINFO_MIME_TYPE);
    $mime = $finfo ? (string) finfo_file($finfo, $tmpPath) : '';
    if ($finfo) {
        finfo_close($finfo);
    }

    $imgInfo = @getimagesize($tmpPath);
    if ($imgInfo === false) {
        jsonOut(['ok' => false, 'message' => 'File bukan gambar yang valid.'], 422);
    }

    $imgType = $imgInfo[2] ?? 0;
    $allowed = [
        IMAGETYPE_JPEG => 'jpg',
        IMAGETYPE_PNG => 'png',
        IMAGETYPE_WEBP => 'webp',
    ];
    if (! isset($allowed[$imgType]) || ! in_array($mime, ['image/jpeg', 'image/png', 'image/webp'], true)) {
        jsonOut(['ok' => false, 'message' => 'Format gambar harus JPG, PNG, atau WebP.'], 422);
    }

    if (! is_dir(UPLOAD_DIR)) {
        mkdir(UPLOAD_DIR, 0755, true);
    }

    $ext = $allowed[$imgType];
    $filename = 'prod_'.bin2hex(random_bytes(8)).'.'.$ext;
    $destPath = UPLOAD_DIR.'/'.$filename;

    $saved = false;
    if (function_exists('imagecreatefromjpeg')) {
        $src = match ($imgType) {
            IMAGETYPE_JPEG => @imagecreatefromjpeg($tmpPath),
            IMAGETYPE_PNG => @imagecreatefrompng($tmpPath),
            IMAGETYPE_WEBP => function_exists('imagecreatefromwebp') ? @imagecreatefromwebp($tmpPath) : false,
            default => false,
        };

        if ($src !== false) {
            if ($imgType === IMAGETYPE_PNG) {
                imagealphablending($src, false);
                imagesavealpha($src, true);
                $saved = @imagepng($src, $destPath, 7);
            } elseif ($imgType === IMAGETYPE_WEBP && function_exists('imagewebp')) {
                imagealphablending($src, false);
                imagesavealpha($src, true);
                $saved = @imagewebp($src, $destPath, 88);
            } else {
                $saved = @imagejpeg($src, $destPath, 88);
            }
            imagedestroy($src);
        }
    }

    if (! $saved) {
        jsonOut(['ok' => false, 'message' => 'Gagal memproses ulang gambar di server.'], 422);
    }

    return UPLOAD_REL_PREFIX.$filename;
}

function cleanupUnusedUpload(string $oldPath, array $items): void
{
    if (! str_starts_with($oldPath, UPLOAD_REL_PREFIX)) {
        return;
    }
    foreach ($items as $it) {
        if (($it['image'] ?? '') === $oldPath) {
            return;
        }
    }
    $full = __DIR__.'/'.str_replace('/', DIRECTORY_SEPARATOR, $oldPath);
    if (is_file($full)) {
        @unlink($full);
    }
}

$action = (string) ($_GET['action'] ?? '');
$method = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET'));

if ($action === 'bootstrap' && $method === 'GET') {
    $auth = isAdminAuthenticated();
    if ($auth && empty($_SESSION['sakinah_csrf'])) {
        $_SESSION['sakinah_csrf'] = bin2hex(random_bytes(32));
    }

    jsonOut([
        'ok' => true,
        'items' => readCatalog(),
        'authenticated' => $auth,
        'csrf_token' => $auth ? (string) $_SESSION['sakinah_csrf'] : null,
    ]);
}

if ($action === 'login' && $method === 'POST') {
    checkRateLimit();

    $body = getJsonBody();
    $password = (string) ($body['password'] ?? ($_POST['password'] ?? ''));

    if ($password === '') {
        jsonOut(['ok' => false, 'message' => 'Password wajib diisi.'], 422);
    }

    $auth = readAuth();
    $hash = (string) ($auth['password_hash'] ?? '');

    if ($hash === '' || ! password_verify($password, $hash)) {
        recordFailedLogin();
        usleep(random_int(150000, 320000));
        jsonOut(['ok' => false, 'message' => 'Password admin tidak sesuai.'], 401);
    }

    clearFailedLogins();
    session_regenerate_id(true);
    $_SESSION['sakinah_admin'] = true;
    $_SESSION['sakinah_last_active'] = time();
    $_SESSION['sakinah_csrf'] = bin2hex(random_bytes(32));

    jsonOut([
        'ok' => true,
        'message' => 'Login admin berhasil.',
        'csrf_token' => (string) $_SESSION['sakinah_csrf'],
    ]);
}

if ($action === 'logout' && $method === 'POST') {
    if (isAdminAuthenticated()) {
        ensureAdminAndCsrf();
    }
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $p = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000, $p['path'], $p['domain'] ?? '', $p['secure'], $p['httponly']);
    }
    session_destroy();

    jsonOut(['ok' => true, 'message' => 'Anda telah keluar dari mode admin.']);
}

if ($action === 'save_product' && $method === 'POST') {
    ensureAdminAndCsrf();

    $input = $_POST !== [] ? $_POST : getJsonBody();
    $items = readCatalog();

    $reqId = cleanText($input['id'] ?? '', 80);
    $name = cleanText($input['name'] ?? '', 140);
    $category = cleanText($input['category'] ?? '', 80);
    $unit = cleanText($input['unit'] ?? 'pcs', 30);
    $mode = cleanText($input['mode'] ?? 'pcs', 20);
    $minQty = max(1, min(100000, (int) ($input['minQty'] ?? 1)));
    $process = cleanText($input['process'] ?? 'Proses Cepat', 60);
    $desc = cleanText($input['desc'] ?? '', 800);

    if (mb_strlen($name) < 2) {
        jsonOut(['ok' => false, 'message' => 'Nama produk minimal 2 karakter.'], 422);
    }
    if (mb_strlen($category) < 2) {
        jsonOut(['ok' => false, 'message' => 'Kategori produk wajib diisi.'], 422);
    }
    if (! in_array($mode, ['pcs', 'm2', 'custom'], true)) {
        $mode = 'pcs';
    }

    $rawPrice = trim((string) ($input['price'] ?? ''));
    if ($mode === 'custom' && $rawPrice === '') {
        $price = null;
    } elseif ($rawPrice === '') {
        $price = null;
    } elseif (! ctype_digit($rawPrice)) {
        jsonOut(['ok' => false, 'message' => 'Harga harus berupa angka bulat positif atau dikosongkan.'], 422);
    } else {
        $price = min(100000000, (int) $rawPrice);
    }

    $rawSpecs = $input['specs'] ?? '';
    $specs = [];
    if (is_array($rawSpecs)) {
        foreach ($rawSpecs as $s) {
            $c = cleanText($s, 120);
            if ($c !== '') {
                $specs[] = $c;
            }
        }
    } else {
        foreach (preg_split('/\r\n|\r|\n/', (string) $rawSpecs) ?: [] as $s) {
            $c = cleanText($s, 120);
            if ($c !== '') {
                $specs[] = $c;
            }
        }
    }
    $specs = array_slice($specs, 0, 8);

    // Find existing item if editing
    $existingIdx = null;
    foreach ($items as $idx => $it) {
        if ($reqId !== '' && ($it['id'] ?? '') === $reqId) {
            $existingIdx = $idx;
            break;
        }
    }

    $oldImage = $existingIdx !== null ? (string) ($items[$existingIdx]['image'] ?? '') : '';
    $imagePath = sanitizeImagePath((string) ($input['image'] ?? ($oldImage !== '' ? $oldImage : 'assets/images/hero-pro.jpg')));

    if (isset($_FILES['image_file']) && ($_FILES['image_file']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE) {
        $imagePath = processUploadedImage($_FILES['image_file']);
    }

    if ($existingIdx !== null) {
        $finalId = $items[$existingIdx]['id'];
    } else {
        $slug = strtolower(trim(preg_replace('/[^a-zA-Z0-9]+/', '-', $name) ?? 'produk', '-'));
        $slug = substr($slug ?: 'produk', 0, 40);
        $finalId = $slug.'-'.bin2hex(random_bytes(3));
    }

    $savedItem = [
        'id' => $finalId,
        'category' => $category,
        'name' => $name,
        'price' => $price,
        'unit' => $unit !== '' ? $unit : 'pcs',
        'mode' => $mode,
        'minQty' => $minQty,
        'process' => $process !== '' ? $process : 'Proses Cepat',
        'image' => $imagePath,
        'desc' => $desc,
        'specs' => $specs,
    ];

    if ($existingIdx !== null) {
        $items[$existingIdx] = $savedItem;
    } else {
        array_unshift($items, $savedItem);
    }

    if (! writeCatalog($items)) {
        jsonOut(['ok' => false, 'message' => 'Gagal menyimpan file katalog di server.'], 500);
    }

    if ($oldImage !== '' && $oldImage !== $imagePath) {
        cleanupUnusedUpload($oldImage, $items);
    }

    jsonOut([
        'ok' => true,
        'message' => $existingIdx !== null ? 'Produk berhasil diperbarui.' : 'Produk baru berhasil ditambahkan.',
        'item' => $savedItem,
        'items' => $items,
    ]);
}

if ($action === 'delete_product' && $method === 'POST') {
    ensureAdminAndCsrf();

    $body = getJsonBody();
    $id = cleanText($body['id'] ?? ($_POST['id'] ?? ''), 80);
    if ($id === '') {
        jsonOut(['ok' => false, 'message' => 'ID produk tidak valid.'], 422);
    }

    $items = readCatalog();
    $removedImg = '';
    $nextItems = [];
    $found = false;

    foreach ($items as $it) {
        if (($it['id'] ?? '') === $id) {
            $found = true;
            $removedImg = (string) ($it['image'] ?? '');
            continue;
        }
        $nextItems[] = $it;
    }

    if (! $found) {
        jsonOut(['ok' => false, 'message' => 'Produk tidak ditemukan.'], 404);
    }

    if (! writeCatalog($nextItems)) {
        jsonOut(['ok' => false, 'message' => 'Gagal menghapus produk dari server.'], 500);
    }

    if ($removedImg !== '') {
        cleanupUnusedUpload($removedImg, $nextItems);
    }

    jsonOut([
        'ok' => true,
        'message' => 'Produk berhasil dihapus.',
        'items' => $nextItems,
    ]);
}

if ($action === 'change_password' && $method === 'POST') {
    ensureAdminAndCsrf();

    $body = getJsonBody();
    $current = (string) ($body['current_password'] ?? '');
    $nextPass = (string) ($body['new_password'] ?? '');
    $confirm = (string) ($body['confirm_password'] ?? '');

    if ($current === '' || $nextPass === '') {
        jsonOut(['ok' => false, 'message' => 'Password lama dan baru wajib diisi.'], 422);
    }
    if (strlen($nextPass) < 8 || strlen($nextPass) > 128) {
        jsonOut(['ok' => false, 'message' => 'Password baru harus 8 sampai 128 karakter.'], 422);
    }
    if ($nextPass !== $confirm) {
        jsonOut(['ok' => false, 'message' => 'Konfirmasi password baru tidak cocok.'], 422);
    }

    $auth = readAuth();
    $hash = (string) ($auth['password_hash'] ?? '');
    if ($hash === '' || ! password_verify($current, $hash)) {
        jsonOut(['ok' => false, 'message' => 'Password lama salah.'], 401);
    }

    $newHash = password_hash($nextPass, PASSWORD_DEFAULT);
    if (! writeAuth(['password_hash' => $newHash, 'updated_at' => date('c')])) {
        jsonOut(['ok' => false, 'message' => 'Gagal menyimpan password baru.'], 500);
    }

    session_regenerate_id(true);
    $_SESSION['sakinah_csrf'] = bin2hex(random_bytes(32));

    jsonOut([
        'ok' => true,
        'message' => 'Password admin berhasil diperbarui.',
        'csrf_token' => (string) $_SESSION['sakinah_csrf'],
    ]);
}

jsonOut(['ok' => false, 'message' => 'Endpoint tidak ditemukan.'], 404);
