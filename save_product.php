<?php

try {
    $pdo = new PDO("pgsql:host=127.0.0.1;dbname=formulario_producto", "postgres", "123456");

    $pdo->beginTransaction();

    $codigo    = $_POST['codigo'] ?? '';
    $nombre    = $_POST['nombre'] ?? '';
    $bodega_id = $_POST['bodega'] ?? '';
    $moneda_id = $_POST['moneda'] ?? '';
    $precio    = $_POST['precio'] ?? '';
    $materiales = $_POST['material'] ?? []; 
    $descripcion = $_POST['descripcion'] ?? '';





    $sqlProducto = "INSERT INTO producto (codigo, nombre, descripcion) VALUES (:codigo, :nombre, :descripcion) RETURNING id";
    $stmtProducto = $pdo->prepare($sqlProducto);
    $stmtProducto->execute([':codigo' => $codigo, ':nombre' => $nombre, ':descripcion' => $descripcion]);
    
    $productId = $stmtProducto->fetchColumn();

    $sqlBodega = "INSERT INTO producto_bodega (producto_id, bodega_id) VALUES (:p_id, :b_id)";
    $stmtBodega = $pdo->prepare($sqlBodega);
    $stmtBodega->execute([':p_id' => $productId, ':b_id' => $bodega_id]);

    $sqlMoneda = "INSERT INTO producto_moneda (producto_id, moneda_id, precio) VALUES (:p_id, :m_id, :precio)";
    $stmtMoneda = $pdo->prepare($sqlMoneda);
    $stmtMoneda->execute([':p_id' => $productId, ':m_id' => $moneda_id, ':precio' => $precio]);

    if (!empty($materiales)) {
        $sqlMateriales = "INSERT INTO producto_material (producto_id, material_id) VALUES (?, ?)";
        $stmtMateriales = $pdo->prepare($sqlMateriales);
        foreach ($materiales as $materialId) {
            $stmtMateriales->execute([$productId, $materialId]);
        }
    }

    $pdo->commit();
    echo "exito: Producto guardado correctamente.";

} catch (Exception $e) {
    if (strpos($e->getMessage(), '23505') !== false) {
        echo "Error: El código del producto ya existe.";
    }else{
        echo "error: Hubo uno o varios errores al intentar guardar";
    }
    
}

