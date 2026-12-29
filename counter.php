<?php
header('Content-Type: application/json');

$file = __DIR__ . '/counter.json';

if (!file_exists($file) || filesize($file) === 0) {
    file_put_contents($file, json_encode(['count' => 0]), LOCK_EX);
}

$data = json_decode(file_get_contents($file), true);
if (!is_array($data) || !isset($data['count'])) {
    $data = ['count' => 0];
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data['count'] = (int)$data['count'] + 1;
    file_put_contents($file, json_encode($data), LOCK_EX);
}

echo json_encode(['count' => (int)$data['count']]);
?>
