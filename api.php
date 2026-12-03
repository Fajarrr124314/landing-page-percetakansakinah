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
const SITE_FILE = DATA_DIR.'/site.json';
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

function readSite(): ?array
{
    if (! is_file(SITE_FILE)) {
        return null;
    }
    $raw = file_get_contents(SITE_FILE);
    $decoded = is_string($raw) ? json_decode($raw, true) : null;

    return is_array($decoded) ? $decoded : null;
}

function writeSite(array $site): bool
{
    if (! is_dir(DATA_DIR)) {
        mkdir(DATA_DIR, 0755, true);
    }
    $encoded = json_encode($site, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($encoded === false) {
        return false;
    }

    return file_put_contents(SITE_FILE, $encoded, LOCK_EX) !== false;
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

function sanitizeImagePath(string $path, string $fallback = 'assets/images/hero-pro.jpg'): string
{
    $path = str_replace('\\', '/', trim($path));
    if (str_contains($path, '..') || str_contains($path, "\0")) {
        return $fallback;
    }
    if (! preg_match('#^assets/images/[a-zA-Z0-9_./-]+$#', $path)) {
        return $fallback;
    }

    return $path;
}

/**
 * Validates and re-encodes an uploaded image using GD to strip any metadata or malicious payloads.
 */
function processUploadedImage(array $file, string $prefix = 'prod_'): string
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
    $safePrefix = preg_match('/^[a-z0-9_]+$/', $prefix) ? $prefix : 'prod_';
    $filename = $safePrefix.bin2hex(random_bytes(8)).'.'.$ext;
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

function cleanupUnusedUpload(string $oldPath, array $items, ?array $site = null): void
{
    if (! str_starts_with($oldPath, UPLOAD_REL_PREFIX)) {
        return;
    }
    foreach ($items as $it) {
        if (($it['image'] ?? '') === $oldPath) {
            return;
        }
    }
    if ($site !== null) {
        foreach (['brandLogo', 'heroImage', 'capCard1Image', 'capCard5Image1', 'capCard5Image2'] as $imgKey) {
            if (($site[$imgKey] ?? '') === $oldPath) {
                return;
            }
        }
    }
    $full = __DIR__.'/'.str_replace('/', DIRECTORY_SEPARATOR, $oldPath);
    if (is_file($full)) {
        @unlink($full);
    }
}

function sanitizeSitePayload(array $raw, ?array $existing): array
{
    $strLimits = [
        'pageTitle' => 160,
        'metaDescription' => 400,
        'brandName' => 100,
        'brandTagline' => 140,
        'shortCity' => 80,
        'waDisplay' => 40,
        'emailAddress' => 120,
        'workshopAddress' => 220,
        'mapQuery' => 220,
        'mapTitle' => 120,
        'mapBtnLabel' => 80,
        'navKeunggulan' => 40,
        'navKatalog' => 40,
        'navCaraOrder' => 40,
        'navLegalitas' => 40,
        'navKontak' => 40,
        'navCtaText' => 40,
        'heroEyebrow' => 140,
        'heroTitleLine1' => 120,
        'heroTitleGradient' => 120,
        'heroSubtitle' => 600,
        'heroCtaPrimary' => 80,
        'heroCtaSecondary' => 80,
        'capKicker' => 80,
        'capTitle' => 180,
        'capSubtitle' => 500,
        'capCard1Tag' => 80,
        'capCard1Title' => 140,
        'capCard1Desc' => 500,
        'capCard2Title' => 140,
        'capCard2Desc' => 500,
        'capCard3Title' => 140,
        'capCard3Desc' => 500,
        'capCard4Title' => 140,
        'capCard4Desc' => 500,
        'capCard5Tag' => 80,
        'capCard5Title' => 140,
        'capCard5Desc' => 500,
        'capCard5LinkText' => 100,
        'catKicker' => 80,
        'catTitle' => 180,
        'catSubtitle' => 500,
        'catSearchPlaceholder' => 180,
        'catEmptyTitle' => 120,
        'catEmptyDesc' => 300,
        'catEmptyBtn' => 80,
        'orderKicker' => 80,
        'orderTitle' => 180,
        'orderSubtitle' => 500,
        'legalKicker' => 80,
        'legalTitle' => 180,
        'legalSubtitle' => 500,
        'legalVerifiedBadge' => 120,
        'legalCardTitle' => 140,
        'visionTag' => 80,
        'missionTag' => 80,
        'contactKicker' => 80,
        'contactTitle' => 180,
        'contactSubtitle' => 500,
        'contactWaLabel' => 80,
        'contactEmailLabel' => 80,
        'contactAddressLabel' => 80,
        'contactBtnWa' => 80,
        'contactBtnEmail' => 80,
        'footerCopyright' => 220,
    ];

    $out = [];
    foreach ($strLimits as $key => $limit) {
        if (array_key_exists($key, $raw)) {
            $out[$key] = cleanText($raw[$key], $limit);
        } elseif ($existing !== null && array_key_exists($key, $existing)) {
            $out[$key] = cleanText($existing[$key], $limit);
        }
    }

    // Normalize WhatsApp digits (keep 62... format when possible)
    $waDigits = preg_replace('/\D+/', '', (string) ($raw['waNumber'] ?? ($existing['waNumber'] ?? '62895626621300'))) ?? '';
    if (str_starts_with($waDigits, '0')) {
        $waDigits = '62'.substr($waDigits, 1);
    }
    if (strlen($waDigits) >= 8 && strlen($waDigits) <= 20) {
        $out['waNumber'] = $waDigits;
    }

    $imageDefaults = [
        'brandLogo' => 'assets/images/logo-sakinah-mark.png',
        'heroImage' => 'assets/images/hero-pro.jpg',
        'capCard1Image' => 'assets/images/atelier-banner.jpg',
        'capCard5Image1' => 'assets/images/prod-neonbox.jpg',
        'capCard5Image2' => 'assets/images/prod-billboard.jpg',
    ];
    foreach ($imageDefaults as $imgKey => $fallback) {
        $candidate = (string) ($raw[$imgKey] ?? ($existing[$imgKey] ?? $fallback));
        $out[$imgKey] = sanitizeImagePath($candidate, $fallback);
    }

    if (isset($raw['heroChips']) && is_array($raw['heroChips'])) {
        $chips = [];
        foreach (array_slice($raw['heroChips'], 0, 3) as $chip) {
            if (! is_array($chip)) {
                continue;
            }
            $chips[] = [
                'label' => cleanText($chip['label'] ?? '', 60),
                'value' => cleanText($chip['value'] ?? '', 120),
            ];
        }
        $out['heroChips'] = $chips;
    } elseif ($existing !== null && isset($existing['heroChips'])) {
        $out['heroChips'] = $existing['heroChips'];
    }

    if (isset($raw['orderSteps']) && is_array($raw['orderSteps'])) {
        $steps = [];
        foreach (array_slice($raw['orderSteps'], 0, 8) as $idx => $step) {
            if (! is_array($step)) {
                continue;
            }
            $num = cleanText($step['num'] ?? sprintf('%02d', $idx + 1), 10);
            $title = cleanText($step['title'] ?? '', 100);
            $desc = cleanText($step['desc'] ?? '', 350);
            if ($title === '' && $desc === '') {
                continue;
            }
            $steps[] = ['num' => $num, 'title' => $title, 'desc' => $desc];
        }
        $out['orderSteps'] = $steps;
    } elseif ($existing !== null && isset($existing['orderSteps'])) {
        $out['orderSteps'] = $existing['orderSteps'];
    }

    if (isset($raw['legalRows']) && is_array($raw['legalRows'])) {
        $rows = [];
        foreach (array_slice($raw['legalRows'], 0, 15) as $row) {
            if (! is_array($row)) {
                continue;
            }
            $label = cleanText($row['label'] ?? '', 100);
            $value = cleanText($row['value'] ?? '', 400);
            if ($label === '' && $value === '') {
                continue;
            }
            $rows[] = ['label' => $label, 'value' => $value];
        }
        $out['legalRows'] = $rows;
    } elseif ($existing !== null && isset($existing['legalRows'])) {
        $out['legalRows'] = $existing['legalRows'];
    }

    foreach (['visionItems', 'missionItems'] as $listKey) {
        if (isset($raw[$listKey]) && is_array($raw[$listKey])) {
            $cleanList = [];
            foreach (array_slice($raw[$listKey], 0, 12) as $line) {
                $txt = cleanText($line, 350);
                if ($txt !== '') {
                    $cleanList[] = $txt;
                }
            }
            $out[$listKey] = $cleanList;
        } elseif ($existing !== null && isset($existing[$listKey])) {
            $out[$listKey] = $existing[$listKey];
        }
    }

    return $out;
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
        'site' => readSite(),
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
        cleanupUnusedUpload($oldImage, $items, readSite());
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
        cleanupUnusedUpload($removedImg, $nextItems, readSite());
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

if ($action === 'save_site' && $method === 'POST') {
    ensureAdminAndCsrf();

    if (isset($_POST['site_json']) && is_string($_POST['site_json'])) {
        $decoded = json_decode($_POST['site_json'], true);
        $rawSite = is_array($decoded) ? $decoded : [];
    } else {
        $rawSite = getJsonBody();
    }

    if ($rawSite === []) {
        jsonOut(['ok' => false, 'message' => 'Data konten situs tidak valid.'], 422);
    }

    $existingSite = readSite();
    $savedSite = sanitizeSitePayload($rawSite, $existingSite);

    $uploadFields = [
        'img_brandLogo' => 'brandLogo',
        'img_heroImage' => 'heroImage',
        'img_capCard1Image' => 'capCard1Image',
        'img_capCard5Image1' => 'capCard5Image1',
        'img_capCard5Image2' => 'capCard5Image2',
    ];
    $oldImages = [];
    foreach ($uploadFields as $fileField => $siteKey) {
        $oldImages[$siteKey] = (string) ($existingSite[$siteKey] ?? '');
        if (isset($_FILES[$fileField]) && ($_FILES[$fileField]['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE) {
            $savedSite[$siteKey] = processUploadedImage($_FILES[$fileField], 'site_');
        }
    }

    if (! writeSite($savedSite)) {
        jsonOut(['ok' => false, 'message' => 'Gagal menyimpan konfigurasi situs di server.'], 500);
    }

    $catalogItems = readCatalog();
    foreach ($uploadFields as $siteKey) {
        $oldPath = $oldImages[$siteKey];
        if ($oldPath !== '' && $oldPath !== ($savedSite[$siteKey] ?? '')) {
            cleanupUnusedUpload($oldPath, $catalogItems, $savedSite);
        }
    }

    jsonOut([
        'ok' => true,
        'message' => 'Semua perubahan teks & profil situs berhasil disimpan.',
        'site' => $savedSite,
    ]);
}

jsonOut(['ok' => false, 'message' => 'Endpoint tidak ditemukan.'], 404);
