<?php
$servidor = 'localhost:3307'; // Altere para 3306 se tiver corrigido o erro do XAMPP
$usuario = 'root';
$senha = '';
$nome_banco = 'teste_db'; // O banco que você acabou de criar

$conexao = new mysqli($servidor, $usuario, $senha, $nome_banco);
$conexao->set_charset('utf8mb4');

if ($conexao->connect_error) {
    header('Content-type: application/json; charset=utf-8');
    echo json_encode([
        'status' => 'nok', 
        'mensagem' => 'Falha na conexão', 
        'data' => []
    ]);
    exit;
}
?>