<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function finish(int $status): never {
    http_response_code($status);
    echo json_encode(['ok' => $status === 200]);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') finish(405);
$raw = file_get_contents(__DIR__.'/config/config.js');
$config = json_decode(rtrim(substr($raw, strpos($raw, '{')), " ;\n\r\t"), true);
$to = $config['email'] ?? '';
if (!filter_var($to, FILTER_VALIDATE_EMAIL)) finish(503);
foreach (['name'=>100,'email'=>254,'service'=>100,'message'=>4000,'consent'=>3] as $key=>$limit) {
    $value = $_POST[$key] ?? null;
    if (!is_string($value) || trim($value)==='' || strlen($value)>$limit || str_contains($value,"\0")) finish(422);
    $fields[$key]=trim($value);
}
if (!empty($_POST['website']) || $fields['consent']!=='yes' || !filter_var($fields['email'], FILTER_VALIDATE_EMAIL) || !in_array($fields['service'],$config['form']['options'],true)) finish(422);
if (str_ends_with($to,'.example') || !function_exists('mail') || (PHP_OS_FAMILY !== 'Windows' && !trim((string)ini_get('sendmail_path')))) finish(503);
$lock=fopen(sys_get_temp_dir().'/'.hash('sha256',__DIR__.$_SERVER['REMOTE_ADDR']), 'c+');
if (!$lock || !flock($lock, LOCK_EX)) finish(503);
if (time()-(int)stream_get_contents($lock)<30) finish(429);
$body=implode("\n",[$fields['service'],$fields['name'],$fields['email'],'',$fields['message']]);
if (!@mail($to,$config['form']['subject'],wordwrap($body,900),"From: ".$to."\r\nReply-To: ".$fields['email']."\r\nContent-Type: text/plain; charset=UTF-8")) finish(503);
rewind($lock);
fwrite($lock,(string)time());
finish(200);
