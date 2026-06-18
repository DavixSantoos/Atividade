const form = document.getElementById('form-forma-pagamento');
const params = new URLSearchParams(window.location.search);
const id = params.get('id');

console.log(id);

async function salvarFormaPagamento() {
    if (id) {
        const titulo = document.getElementById('titulo-pagina');
        if (titulo) titulo.innerText = "Editar Forma de Pagamento";

        try {
            const token = localStorage.getItem('token');
            // Corrigido de /pagamento para /FormaPagamento
            const response = await fetch(`${API_BASE_URL}/FormaPagamento/${id}`, {
                method: 'GET',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            
            if (!response.ok) throw new Error("Erro ao carregar forma de pagamento!");

            const forma = await response.json();
            console.log(forma);

            document.getElementById('nome').value = forma.nome;
            document.getElementById('tipo').value = forma.tipo;
            document.getElementById('ativo').checked = forma.ativo;

        } catch (error) {
            console.log("Erro ao carregar Forma de Pagamento: ", error);
            alert('Erro ao carregar dados da forma de pagamento');
        }
    }

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const nome = document.getElementById('nome').value;
            const tipo = document.getElementById('tipo').value;
            const ativo = document.getElementById('ativo').checked;

            if (!nome || !tipo) {
                alert('Por favor, preencha todos os campos obrigatórios!');
                return;
            }

            const formaDados = {
                id: id ? parseInt(id) : 0,
                nome: nome,
                tipo: tipo,
                ativo: ativo
            };

            const method = id ? 'PUT' : 'POST';
            // Centralizado para usar sempre /FormaPagamento tanto no PUT quanto no POST
            const url = id ? `${API_BASE_URL}/FormaPagamento/${id}` : `${API_BASE_URL}/FormaPagamento`;

            try {
                const token = localStorage.getItem('token');
                const response = await fetch(url, {
                    method: method,
                    headers: { 
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(formaDados)
                });

                if (!response.ok) throw new Error("Erro ao salvar forma de pagamento");

                alert('Salvo com sucesso!');
                window.location.href = 'index.html';
                
            } catch (error) {
                console.error("Erro ao salvar: ", error);
                alert('Erro ao salvar os dados. Verifique o perfil de Gerente.');
            }
        });
    }
}

salvarFormaPagamento();