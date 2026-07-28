<?php
// api/save_case.php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

// Handle preflight OPTIONS request for CORS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once 'db.php';

// React fetch() sends data as a JSON payload, so we must decode it
$data = json_decode(file_get_contents("php://input"));

// Verify that the required fields are not empty
if (!empty($data->patientId) && !empty($data->procedure) && !empty($data->surgeon) && !empty($data->date)) {
    try {
        $query = "INSERT INTO surgeries (patient_id, procedure_type, surgeon, surgery_date, notes) 
                  VALUES (?, ?, ?, ?, ?)";

        $stmt = $pdo->prepare($query);
        $stmt->execute([
            $data->patientId,
            $data->procedure,
            $data->surgeon,
            $data->date,
            $data->notes ?? null // Notes are optional
        ]);

        echo json_encode(["message" => "Surgical record saved successfully."]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["error" => "Failed to save record: " . $e->getMessage()]);
    }
} else {
    http_response_code(400);
    echo json_encode(["error" => "Incomplete data provided. Please fill all required fields."]);
}
