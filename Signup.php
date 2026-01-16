<?php
$servername = "localhost";
$username = "root"; // Change this if your DB uses a different username
$password = "";     // Your DB password
$dbname = "elix_band"; // Your database name

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) { die("Connection failed: " . $conn->connect_error); }

$user = $_POST['username'];
$email = $_POST['email'];
$pass = password_hash($_POST['password'], PASSWORD_DEFAULT);

$sql = "INSERT INTO users (username, email, password) VALUES ('$user', '$email', '$pass')";

if ($conn->query($sql) === TRUE) {
    echo "Signup successful. <a href='login.html'>Login now</a>";
} else {
    echo "Error: " . $conn->error;
}

$conn->close();
?>