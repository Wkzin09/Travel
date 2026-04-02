<?php
<?php
include("conexao.php");

// 1. Verifica se os dados chegaram para evitar erros de "index undefined"
$email = isset($_POST['email']) ? $_POST['email'] : '';
$password = isset($_POST['password']) ? $_POST['password'] : '';

// 2. A CONSULTA CORRETA (Usando 'senha' como está no seu phpMyAdmin)
// Importante: Coloque as variáveis com $ dentro das aspas
$sql = "SELECT * FROM clientes WHERE email = '$email' AND senha = '$password'";
$resultado = $conn->query($sql);

if ($resultado && $resultado->num_rows > 0) {
    $usuario = $resultado->fetch_assoc();
    
    // Retorna Sucesso
    echo json_encode([
        "success" => true,
        "nome" => $email // Usamos o email já que não tem coluna 'nome' ainda
    ]);
} else {
    // Retorna Falha
    echo json_encode([
        "success" => false,
        "message" => "E-mail ou senha incorretos!"
    ]);
}
?>