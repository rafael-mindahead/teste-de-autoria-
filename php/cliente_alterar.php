<?php
include_once('conexao.php');
$retorno = ['status' => '', 'mensagem' => '', 'data' => []];

if (isset($_GET['id'])) {
    $nome = $_POST['nome'] ?? '';
    $email = $_POST['email'] ?? '';
    $telefone = $_POST['telefone'] ?? '';
    $documento = $_POST['documento'] ?? '';
    $id = $_GET['id'];

    $stmt = $conexao->prepare('UPDATE clientes SET nome = ?, email = ?, telefone = ?, documento = ? WHERE id = ?');
    // 'ssssi' -> 4 strings (nome, email, tel, doc) e 1 integer (id)
    $stmt->bind_param('ssssi', $nome, $email, $telefone, $documento, $id);
    $stmt->execute();

    if ($stmt->affected_rows > 0) {
        $retorno['status'] = 'ok';
        $retorno['mensagem'] = 'Cliente atualizado com sucesso!';
    } else {
        $retorno['status'] = 'nok';
        $retorno['mensagem'] = 'Nenhuma alteração foi realizada.';
    }
    $stmt->close();
} else {
    $retorno['status'] = 'nok';
    $retorno['mensagem'] = 'ID não informado.';
}

$conexao->close();
header('Content-type: application/json; charset=utf-8');
echo json_encode($retorno);
?>