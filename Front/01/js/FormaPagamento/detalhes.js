const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get('id');


async function buscarDetalhes() {
    try {
          const response = await fetch(`${API_BASE_URL}/Formapagamento/${id}`);
        const pagamento = await response.json();

        console.log(pagamento);
 document.getElementById("dados-pagamento").innerHTML = `
            <p><strong>ID</strong>: ${pagamento.id}</p>
            <p><strong>Nome</strong>: ${pagamento.nome}</p>
            <p><strong>ativo</strong>: ${pagamento.ativo}</p>
           
        `
    } catch (error) {
        document.getElementById("dados-pagamento").innerHTML = '<p style="color: red;">Erro ao carregar detalhes</p>'
    }
}

buscarDetalhes();
    
