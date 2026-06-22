<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "speak_to_text";

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$id = intval($_POST['id']);
$action = $_POST['action'];

if ($action === "update") {
    $summary = $conn->real_escape_string($_POST['summary']);
    $sql = "UPDATE transcripts SET summary='$summary' WHERE id=$id";
    echo ($conn->query($sql) === TRUE) ? "Summary updated." : "Update error.";
} elseif ($action === "delete") {
    $sql = "DELETE FROM transcripts WHERE id=$id";
    echo ($conn->query($sql) === TRUE) ? "Summary deleted." : "Delete error.";
}

$conn->close();
?>
