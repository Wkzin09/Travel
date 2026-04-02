<?php
$host = "localhost";
$user = "root";
$pass = ""; // No XAMPP a senha padrão é vazia
$db   = "travel_login";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("Erro na conexão: " . $conn->connect_error);
}
?>