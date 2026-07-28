<?php
// api/fetch_cases.php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

require_once 'db.php';

try {
    // Select data and map column names to match your React component's expected keys
    $query = "SELECT patient_id AS id, procedure_type AS `procedure`, surgeon, surgery_date AS date, status 
              FROM surgeries 
              ORDER BY surgery_date DESC";

    $stmt = $pdo->query($query);
    $cases = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($cases);
} catch (PDOException $e) {
    echo json_encode(["error" => $e->getMessage()]);
}
