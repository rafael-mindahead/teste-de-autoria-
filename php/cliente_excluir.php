<?php
include_once('conexao.php');
$retorno = ['status' => '', 'mensagem' => '', 'data' => []];

if (isset($_GET['id'])) {
    $stmt = $conexao->prepare('DELETE FROM clientes WHERE id = ?');
    $stmt->bind_param('i', $_GET['id']);
    $stmt->execute();

    if ($stmt->affected_rows > 0) {
        $retorno['status'] = 'ok';
        $retorno['mensagem'] = 'Cliente excluído com sucesso!';
    } else {
        $retorno['status'] = 'nok';
        $retorno['mensagem'] = 'Falha ao excluir o cliente.';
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