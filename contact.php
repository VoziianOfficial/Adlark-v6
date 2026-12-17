<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function finish(int $status, string $reason = ''): void {
    if ($reason !== '') error_log('Contact form: '.$reason);
    http_response_code($status);
    echo json_encode(['ok' => $status === 200]);
    exit;
}

function validEmail($value): bool {
    return is_string($value) && strlen($value) <= 254
        && !preg_match('/[\r\n\x00]/', $value)
        && filter_var($value, FILTER_VALIDATE_EMAIL) !== false;
}

function encodeHeader(string $value): string {
    $words = [];
    $chunk = '';
    foreach (preg_split('//u', $value, -1, PREG_SPLIT_NO_EMPTY) as $character) {
        if (strlen($chunk.$character) > 42) {
            $words[] = '=?UTF-8?B?'.base64_encode($chunk).'?=';
            $chunk = '';
        }
        $chunk .= $character;
    }
    if ($chunk !== '') $words[] = '=?UTF-8?B?'.base64_encode($chunk).'?=';
    return implode("\r\n ", $words);
}

function sendMessage(string $to, string $from, string $subject, string $body, array $headers): bool {
    $host = trim((string)getenv('SMTP_HOST'));
    if ($host === '') {
        if (!function_exists('mail')) throw new RuntimeException('PHP mail() is unavailable; configure an SMTP transport.');
        return @mail($to, $subject, $body, implode("\r\n", $headers), '-f'.escapeshellarg($from));
    }
    if (!function_exists('curl_init')) throw new RuntimeException('SMTP requires the PHP cURL extension.');
    $encryption = strtolower(trim((string)(getenv('SMTP_ENCRYPTION') ?: 'tls')));
    $port = filter_var(getenv('SMTP_PORT') ?: ($encryption === 'ssl' ? '465' : '587'), FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 65535]]);
    if (!filter_var($host, FILTER_VALIDATE_DOMAIN, FILTER_FLAG_HOSTNAME) || !$port || !in_array($encryption, ['tls', 'ssl'], true)) {
        throw new RuntimeException('Invalid SMTP host, port or encryption; use tls (STARTTLS) or ssl (implicit TLS).');
    }
    $scheme = $encryption === 'ssl' ? 'smtps' : 'smtp';
    if (!in_array($scheme, curl_version()['protocols'], true)) throw new RuntimeException('This PHP cURL build does not support SMTP.');
    $username = (string)getenv('SMTP_USERNAME');
    $password = (string)getenv('SMTP_PASSWORD');
    if (($username === '') !== ($password === '')) throw new RuntimeException('Set both SMTP_USERNAME and SMTP_PASSWORD.');
    $message = 'To: <'.$to.">\r\nSubject: ".$subject."\r\n".implode("\r\n", $headers)."\r\n\r\n".$body;
    $stream = fopen('php://temp', 'w+');
    if (!$stream) throw new RuntimeException('Could not prepare the message.');
    fwrite($stream, $message);
    rewind($stream);
    $curl = curl_init($scheme.'://'.$host.':'.$port);
    try {
        $options = [
            CURLOPT_UPLOAD => true,
            CURLOPT_INFILE => $stream,
            CURLOPT_INFILESIZE => strlen($message),
            CURLOPT_MAIL_FROM => $from,
            CURLOPT_MAIL_RCPT => [$to],
            CURLOPT_USE_SSL => CURLUSESSL_ALL,
            CURLOPT_SSL_VERIFYPEER => true,
            CURLOPT_SSL_VERIFYHOST => 2,
            CURLOPT_CONNECTTIMEOUT => 5,
            CURLOPT_TIMEOUT => 15,
            CURLOPT_RETURNTRANSFER => true
        ];
        if ($username !== '') {
            $options[CURLOPT_USERNAME] = $username;
            $options[CURLOPT_PASSWORD] = $password;
        }
        if (!curl_setopt_array($curl, $options)) throw new RuntimeException('Could not configure SMTP.');
        if (curl_exec($curl) === false) throw new RuntimeException('SMTP transfer failed (cURL code '.curl_errno($curl).').');
        return true;
    } finally {
        unset($curl);
        fclose($stream);
    }
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    finish(405);
}
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 65536) finish(413);

$raw = @file_get_contents(__DIR__.'/config/config.js');
if ($raw === false) finish(503, 'Cannot read config/config.js.');
$raw = preg_replace('/^\xEF\xBB\xBF/', '', $raw);
if (!preg_match('/\A\s*window\s*\.\s*config\s*=\s*(\{.*\})\s*;?\s*\z/s', $raw, $matches)) finish(503, 'Invalid config assignment.');
$config = json_decode($matches[1], true);
if (json_last_error() !== JSON_ERROR_NONE || !is_array($config)) finish(503, 'Config must contain a valid JSON object.');
$to = is_string($config['email'] ?? null) ? trim($config['email']) : '';
if (!validEmail($to) || preg_match('/\.example$/i', $to)) finish(503, 'Set a real recipient address in config.email.');
$form = $config['form'] ?? null;
if (!is_array($form) || !is_array($form['options'] ?? null) || !$form['options']) finish(503, 'Invalid form options in config.');
$subject = $form['subject'] ?? null;
if (!is_string($subject) || trim($subject) === '' || strlen($subject) > 1000 || !preg_match('//u', $subject) || preg_match('/[\x00-\x1F\x7F]/', $subject)) finish(503, 'Invalid form subject in config.');

$fields = [];
foreach (['name' => 100, 'email' => 254, 'service' => 100, 'message' => 4000, 'consent' => 3] as $key => $limit) {
    $value = $_POST[$key] ?? null;
    if (!is_string($value) || strlen($value) > $limit * 4 || !preg_match('//u', $value)
        || preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $value)
        || ($key !== 'message' && preg_match('/[\r\n]/', $value))) finish(422);
    $value = trim($value);
    if ($value === '' || preg_match_all('/./us', $value) > $limit) finish(422);
    $fields[$key] = $value;
}
$honeypot = $_POST['website'] ?? '';
if (!is_string($honeypot) || trim($honeypot) !== '' || !empty($_FILES) || $fields['consent'] !== 'yes'
    || !validEmail($fields['email']) || !in_array($fields['service'], $form['options'], true)) finish(422);

$domain = strtolower(rtrim((string)($_SERVER['SERVER_NAME'] ?? ''), '.'));
$domain = preg_replace('/^www\./', '', $domain);
$from = trim((string)(getenv('MAIL_FROM') ?: ini_get('sendmail_from')));
if ($from === '' && validEmail(getenv('SMTP_USERNAME'))) $from = (string)getenv('SMTP_USERNAME');
if ($from === '' && strpos($domain, '.') !== false && filter_var($domain, FILTER_VALIDATE_DOMAIN, FILTER_FLAG_HOSTNAME)) $from = 'no-reply@'.$domain;
if (!validEmail($from)) finish(503, 'Set MAIL_FROM to an authorised sender address.');

$lockPath = sys_get_temp_dir().'/adlark-contact-'.hash('sha256', __DIR__."\0".($_SERVER['REMOTE_ADDR'] ?? ''));
$lock = @fopen($lockPath, 'c+');
if (!$lock) finish(503, 'Cannot open the submission rate limit.');
if (!@flock($lock, LOCK_EX | LOCK_NB)) {
    fclose($lock);
    header('Retry-After: 30');
    finish(429);
}
$remaining = 30 - (time() - (int)stream_get_contents($lock));
if ($remaining > 0) {
    fclose($lock);
    header('Retry-After: '.min(30, $remaining));
    finish(429);
}

try {
    $name = $config['name'] ?? '';
    if (!is_string($name) || !preg_match('//u', $name)) throw new RuntimeException('Invalid site name in config.');
    $message = preg_replace('/\r\n|\r|\n/', "\r\n", $fields['message']);
    $body = implode("\r\n", ['Website: '.$name, 'Name: '.$fields['name'], 'Email: '.$fields['email'], 'Service: '.$fields['service'], 'Consent: yes', '', $message]);
    $body = chunk_split(base64_encode($body), 76, "\r\n");
    $headers = [
        'Date: '.date(DATE_RFC2822),
        'Message-ID: <'.bin2hex(random_bytes(16)).'@'.substr($from, strrpos($from, '@') + 1).'>',
        'From: '.($name !== '' ? encodeHeader($name).' ' : '').'<'.$from.'>',
        'Reply-To: '.$fields['email'],
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64'
    ];
    if (!sendMessage($to, $from, encodeHeader(trim($subject)), $body, $headers)) throw new RuntimeException('The server mail transport rejected the message.');
    rewind($lock);
    if (!ftruncate($lock, 0) || fwrite($lock, (string)time()) === false || !fflush($lock)) error_log('Contact form: could not update the submission rate limit.');
} catch (Throwable $error) {
    fclose($lock);
    finish(503, $error->getMessage());
}
fclose($lock);
finish(200);
