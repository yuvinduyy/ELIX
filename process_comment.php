<?php
$host = "localhost";
$user = "root";
$password = "";
$database = "elix";

$conn = new mysqli($host, $user, $password, $database);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name = $conn->real_escape_string($_POST["name"]);
    $comment = $conn->real_escape_string($_POST["comment"]);

    $sql = "INSERT INTO comments (name, comment) VALUES ('$name', '$comment')";
    if ($conn->query($sql) === TRUE) {
        header("Location: comments.html");
        exit();
    } else {
        echo "Error: " . $conn->error;
    }
}

$conn->close();
?>