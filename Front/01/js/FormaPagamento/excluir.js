const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get('id');

async function BuscarPagamento() {
    try {
        const token = localStorage.getItem('token');
        // Rota corrigida com autenticação
        const response = await fetch(`${API_BASE_URL}/FormaPagamento/${id}`, {
            method: 'GET',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (!response.ok) throw new Error("Erro ao Carregar Pagamento");

        const pagamento = await response.json();
        console.log(pagamento);

        // Corrigido de innerText para innerHTML para renderizar as tags de título
        document.getElementById("dados-pagamento").innerHTML = `
            <h3>${pagamento.nome}</h3>
            <h4><strong>Tipo: </strong> ${pagamento.tipo}</h4>
            <h4><strong>Status: </strong> ${pagamento.ativo ? 'Ativo' : 'Inativo'}</h4>
        `;

    } catch (error) {
        console.error("Erro ao carregar detalhes ", error);
        document.getElementById("dados-pagamento").innerHTML = `<p style="color: red;"> Erro ao carregar dados do pagamento</p>`;
    }
}

document.getElementById("btn-excluir").addEventListener('click', async () => {
    try {
        const token = localStorage.getItem('token');
        // Rota corrigida e inclusão de Authorization header
        const response = await fetch(`${API_BASE_URL}/FormaPagamento/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!response.ok) throw new Error("Erro ao excluir Pagamento");

        alert("Excluído com sucesso!");
        window.location.href = 'index.html';
    } catch (error) {
        console.log("Erro ao excluir: ", error);
        alert("Erro ao excluir a forma de pagamento. Verifique se possui nível de Gerente.");
    }
});

BuscarPagamento();