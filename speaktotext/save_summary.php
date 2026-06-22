<?php
// save_summary.php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "speak_to_text";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    http_response_code(500);
    echo "Connection failed: " . $conn->connect_error;
    exit;
}

$summary = $_POST['summary'] ?? '';
if (!empty($summary)) {
    $summary = $conn->real_escape_string($summary);
    $sql = "INSERT INTO transcripts (summary) VALUES ('$summary')";
    if ($conn->query($sql) === TRUE) {
        echo "Summary saved successfully!";
    } else {
        http_response_code(500);
        echo "Database error: " . $conn->error;
    }
} else {
    http_response_code(400);
    echo "Summary is empty.";
}
$conn->close();
?>
