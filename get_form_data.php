<?php

header('Content-Type: application/json');
$pdo = new PDO("pgsql:host=127.0.0.1;dbname=formulario_producto", "postgres", "123456");
$data = [
    'sucursales' => $pdo->query("SELECT id, nombre FROM sucursal")->fetchAll(PDO::FETCH_ASSOC),
    'bodegas'    => $pdo->query("SELECT id, nombre, sucursal_id FROM bodega")->fetchAll(PDO::FETCH_ASSOC),
    'monedas'    => $pdo->query("SELECT id, nombre FROM moneda")->fetchAll(PDO::FETCH_ASSOC),
    'materiales' => $pdo->query("SELECT id, nombre FROM material")->fetchAll(PDO::FETCH_ASSOC)
];

echo json_encode($data);