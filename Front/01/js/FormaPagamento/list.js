async function carregarFormasPagamento() {
    try {
       
        const response = await fetch(`${API_BASE_URL}/FormaPagamento`, {
            method: 'GET',
            headers: getHeaders() 
        });

        
        if (response.status == 401) {
            alert("Sessão expirada! por favor, faça login novamente ");
            localStorage.removeItem('token');
            window.location.href = '../../index.html';
            return;
        } 
       
        else if (response.status == 403) {
            alert("sem acesso ao recurso!");
            localStorage.removeItem('token');
            window.location.href = '../../index.html';
            return;
        } 

       
        const formasPagamento = await response.json();

       
        const tbody = document.getElementById("tabela-formas-pagamento");
        tbody.innerHTML = '';

       
        formasPagamento.forEach(forma => {
            const novaLinhaDaTabela = document.createElement('tr');
            
           
            novaLinhaDaTabela.innerHTML = `
                <td>${forma.id}</td>
                <td>${forma.nome}</td>
                <td>${forma.tipo}</td>
                <td>${forma.ativo ? 'Ativo' : 'Inativo'}</td>
                <td>
                    <a href="./detalhes.html?id=${forma.id}">Detalhes</a>
                    <a href="./form.html?id=${forma.id}">Editar</a>
                    <a href="./excluir.html?id=${forma.id}">Excluir</a>
                </td>
            `;
            tbody.appendChild(novaLinhaDaTabela);
        });
      
    } catch (error) {
        console.error("Erro ao carregar formas de pagamento", error);
    }
}

// Executa a função assim que a página abre
carregarFormasPagamento();