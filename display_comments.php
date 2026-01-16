<?php
// Database connection details
$host = "localhost";
$user = "root";
$password = "";
$database = "elix_db";

$conn = new mysqli($host, $user, $password, $database);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$sql = "SELECT name, comment, created_at FROM comments ORDER BY created_at DESC";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        echo "<div class='comment'>";
        echo "<h4>" . htmlspecialchars($row['name']) . "</h4>";
        echo "<p>" . htmlspecialchars($row['comment']) . "</p>";
        echo "<small>Posted on " . $row['created_at'] . "</small>";
        echo "</div>";
    }
} else {
    echo "<p>No comments yet. Be the first to comment!</p>";
}

$conn->close();
?>