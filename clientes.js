document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("cliente-form");
    const listaHtml = document.getElementById("lista-clientes");
    const btnSalvar = document.getElementById("btn-salvar");
    
    // Carrega clientes do LocalStorage
    //let clientes = JSON.parse(localStorage.getItem("gennus_clientes")) || [];
    //function renderizarClientes() {
     // buscando os clientes
     async function renderizarClientes() {
        const retorno = await fetch('./php/cliente_get.php');
        const resposta = await retorno.json();

        listaHtml.innerHTML = "";

        // verifica o padrao de retorno

        if (resposta.status === 'ok'){
            resposta.data.forEach((cli) =>{
                const tr  = document.createElement("tr");
                tr.innerHTML = `
                <td>${cli.nome}</td>
                <td>${cli.email}</td>
                <td>${cli.telefone}</td>
                <td>${cli.documento}</td>
                <td>
                    <button class="btn-edit" onclick="editarCliente(${cli.id})">Editar</button>
                    <button class="btn-delete" onclick="excluirCliente(${cli.id})">Excluir</button>
                </td>
            `;
            listaHtml.appendChild(tr);
            });
        }
     }
     
     form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const id = document.getElementById("cliente-id").value;
        const fd = new FormData();

        fd.append('nome', document.getElementById("nome").value);
        fd.append('email', document.getElementById("email").value);
        fd.append('telefone', document.getElementById("telefone").value);
        fd.append('documento', document.getElementById("documento").value);

        if (id === "") {
            // inserir novo fetch e form data
            const retorno = await fetch('./php/cliente_novo.php',{method: 'POST', body: fd});
            const resposta = await retorno.json();

            if (resposta.status === 'ok') {
                alert(resposta.mensagem);
            }else {
                alert("erro: " + resposta.mensagem);
            }
        }else{
            // alterar existente (fetch POST + url + formdata)
            const retorno = await fetch('./php/cliente_alterar.php?id=' + id, { method: 'POST', body: fd });
            const resposta = await retorno.json();

            if (resposta.status === 'ok') {
                alert(resposta.mensagem);
                document.getElementById("cliente-id").value = "";
                btnSalvar.textContent = "cadastrar cliente";
            }else {
                alert("erro: " + resposta.mensagem);
            }
        }
        form.reset();
        renderizarClientes();
     });
     window.editarCliente = async (id) => {
        const retorno = await fetch('./php/cliente_get.php?id=' + id);
        const resposta = await retorno.json();

        if (resposta.status === 'ok') {
            const cli = resposta.data[0];
            document.getElementById("email").value = cli.email;
            document.getElementById("telefone").value = cli.telefone;
            document.getElementById("documento").value = cli.documento;
            document.getElementById("cliente-id").value = cli.id;

            btnSalvar.textContent = "Atualizar Cliente";
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
     };
     window.excluirCliente = async (id) => {
        if (confirm("deseja realmente excluir este cliente")){ 
            //exclui passando o id na url

            const retorno = await fetch('./php/cliente_excluir.php?id=' + id);
            const resposta = await retorno.json();

            alert(resposta.mensagem);
            if (resposta.status === 'ok') {
                renderizarClientes();
            }
        }
     };
         renderizarClientes();
});
        
        
        //clientes.forEach((cli, index) => {
            //const tr = document.createElement("tr");
            //tr.innerHTML = `
                //<td>${cli.nome}</td>
                //<td>${cli.email}</td>
                //<td>${cli.telefone}</td>
                //<td>${cli.documento}</td>
                //<td>
                    //<button class="btn-edit" onclick="editarCliente(${index})">Editar</button>
                    //<button class="btn-delete" onclick="excluirCliente(${index})">Excluir</button>
                //</td>
            //`

    //form.addEventListener("submit", (e) => {
        //e.preventDefault();
        
        //const id = document.getElementById("cliente-id").value;
        //const novoCliente = {
            //nome: document.getElementById("nome").value,
            //email: document.getElementById("email").value,
            //telefone: document.getElementById("telefone").value,
            //documento: document.getElementById("documento").value
        //};

        //if (id === "") {
            // Adicionar novo
            //clientes.push(novoCliente);
       // } else {
            // Editar existente
            //clientes[id] = novoCliente;
            //document.getElementById("cliente-id").value = "";
            //btnSalvar.textContent = "Cadastrar Cliente";
        //}

        //localStorage.setItem("gennus_clientes", JSON.stringify(clientes));
        //form.reset();
        //renderizarClientes();
    //});


    //window.editarCliente = (index) => {
        //const cli = clientes[index];
        //document.getElementById("nomeMae").value = cli.nomeMae ||"";
        //document.getElementById("email").value = cli.email;
        //document.getElementById("telefone").value = cli.telefone;
        //document.getElementById("documento").value = cli.documento;
        //document.getElementById("cliente-id").value = index;
        
        //btnSalvar.textContent = "Atualizar Cliente";
        //window.scrollTo({ top: 0, behavior: 'smooth' });
    //};

    //window.excluirCliente = (index) => {
        //if (confirm("Deseja realmente excluir este cliente?")) {
            //clientes.splice(index, 1);
            //localStorage.setItem("gennus_clientes", JSON.stringify(clientes));
            //renderizarClientes();
        //}
    //};

