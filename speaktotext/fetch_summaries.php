<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "speak_to_text";

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$sql = "SELECT id, summary FROM transcripts ORDER BY id DESC";
$result = $conn->query($sql);

$summaries = [];

if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $summaries[] = $row;
    }
}

echo json_encode($summaries);

$conn->close();
?>

