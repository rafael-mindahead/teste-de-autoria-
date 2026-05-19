<?php
include_once('conexao.php');
$retorno = ['status' => '', 'mensagem' => '', 'data' => []];

// Recebe os dados do FormData enviados pelo Fetch
$nome = $_POST['nome'] ?? '';
$email = $_POST['email'] ?? '';
$telefone = $_POST['telefone'] ?? '';
$documento = $_POST['documento'] ?? '';

$stmt = $conexao->prepare('INSERT INTO clientes (nome, email, telefone, documento) VALUES (?, ?, ?, ?)');
$stmt->bind_param('ssss', $nome, $email, $telefone, $documento);
$stmt->execute();

if ($stmt->affected_rows > 0) {
    $retorno['status'] = 'ok';
    $retorno['mensagem'] = 'Cliente cadastrado com sucesso!';
} else {
    $retorno['status'] = 'nok';
    $retorno['mensagem'] = 'Falha ao cadastrar o cliente.';
}

$stmt->close();
$conexao->close();
header('Content-type: application/json; charset=utf-8');
echo json_encode($retorno);
?>