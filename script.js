// Espera o DOM (estrutura HTML) ser completamente carregado
document.addEventListener('DOMContentLoaded', () => {

    // === 1. SELEÇÃO DOS ELEMENTOS DO DOM ===
    // Formulário e seus campos
    const form = document.getElementById('form-lancamento');
    const inputDescricao = document.getElementById('descricao');
    const inputValor = document.getElementById('valor');
    const selectTipo = document.getElementById('tipo');
    const inputData = document.getElementById('data');

    // Cards de Resumo
    const pTotalEntradas = document.getElementById('total-entradas');
    const pTotalSaidas = document.getElementById('total-saidas');
    const pTotalSaldo = document.getElementById('total-saldo');

    // Tabela
    const tabelaCorpo = document.getElementById('tabela-corpo');

    // === 2. DADOS DA APLICAÇÃO ===
    // Tenta carregar os dados do localStorage. Se não houver, usa um array vazio.
    let transacoes = JSON.parse(localStorage.getItem('transacoes')) || [];

    // === 3. FUNÇÕES PRINCIPAIS ===

    /**
     * Salva o array de transações no localStorage
     */
    function salvarLocalStorage() {
        localStorage.setItem('transacoes', JSON.stringify(transacoes));
    }

    /**
     * Atualiza os cards de resumo (Entradas, Saídas, Saldo)
     */
    function atualizarCards() {
        // Calcula o total de entradas
        const entradas = transacoes
            .filter(t => t.tipo === 'entrada')
            .reduce((acc, t) => acc + t.valor, 0);

        // Calcula o total de saídas
        const saidas = transacoes
            .filter(t => t.tipo === 'saida')
            .reduce((acc, t) => acc + t.valor, 0);

        // Calcula o saldo
        const saldo = entradas - saidas;

        // Atualiza o HTML com os valores formatados
        pTotalEntradas.textContent = formatarMoeda(entradas);
        pTotalSaidas.textContent = formatarMoeda(saidas);
        pTotalSaldo.textContent = formatarMoeda(saldo);

        // Adiciona classe de cor ao saldo
        pTotalSaldo.classList.remove('text-ok', 'text-bad');
        if (saldo > 0) {
            pTotalSaldo.classList.add('text-ok');
        } else if (saldo < 0) {
            pTotalSaldo.classList.add('text-bad');
        }
    }

    /**
     * Renderiza (desenha) todas as transações na tabela
     */
    function renderizarTabela() {
        // Limpa a tabela antes de adicionar as linhas
        tabelaCorpo.innerHTML = '';

        // Se não houver transações, exibe uma mensagem
        if (transacoes.length === 0) {
            tabelaCorpo.innerHTML = '<tr><td colspan="5" style="text-align:center; color: var(--muted);">Nenhum lançamento cadastrado.</td></tr>';
            return;
        }

        // Cria uma linha (<tr>) para cada transação
        transacoes.forEach(transacao => {
            const tr = document.createElement('tr');

            // Define a classe de cor e o sinal para o valor
            const classeValor = transacao.tipo === 'entrada' ? 'text-ok' : 'text-bad';
            const sinal = transacao.tipo === 'entrada' ? '+' : '-';
            
            // Define a classe de cor e o texto para o badge
            const classeBadge = transacao.tipo === 'entrada' ? 'bg-ok text-ok' : 'bg-bad text-bad';
            const textoBadge = transacao.tipo === 'entrada' ? 'Entrada' : 'Saída';

            // Monta o HTML da linha
            tr.innerHTML = `
                <td>${transacao.descricao}</td>
                <td class="${classeValor}" style="font-weight: 700;">${sinal} ${formatarMoeda(transacao.valor)}</td>
                <td><span class="badge ${classeBadge}">${textoBadge}</span></td>
                <td>${formatarData(transacao.data)}</td>
                <td class="acao">
                    <button class="btn-delete" title="Excluir lançamento" onclick="App.removerTransacao(${transacao.id})">
                        X
                    </button>
                </td>
            `;

            // Adiciona a linha ao corpo da tabela
            tabelaCorpo.appendChild(tr);
        });
    }

    /**
     * Lida com o envio do formulário
     * @param {Event} event O evento de submit
     */
    function adicionarTransacao(event) {
        event.preventDefault(); // Impede o recarregamento da página

        // Pega os valores dos campos
        const descricao = inputDescricao.value.trim();
        const valor = parseFloat(inputValor.value);
        const tipo = selectTipo.value;
        const data = inputData.value; // Formato AAAA-MM-DD

        // Validação simples
        if (!descricao || !valor || !data) {
            alert('Por favor, preencha todos os campos.');
            return;
        }

        // Cria o objeto da nova transação
        const novaTransacao = {
            id: gerarID(),
            descricao: descricao,
            valor: valor,
            tipo: tipo,
            data: data
        };

        // Adiciona a nova transação ao array
        transacoes.push(novaTransacao);

        // Salva no localStorage
        salvarLocalStorage();

        // Atualiza a interface
        atualizarTudo();

        // Limpa os campos do formulário
        form.reset();
        inputDescricao.focus(); // Coloca o foco de volta no primeiro campo
    }

    /**
     * Remove uma transação pelo seu ID
     * @param {number} id O ID da transação a ser removida
     */
    function removerTransacao(id) {
        if (!confirm('Tem certeza que deseja excluir este lançamento?')) {
            return;
        }

        // Filtra o array, mantendo apenas as transações com ID diferente
        transacoes = transacoes.filter(t => t.id !== id);

        // Salva no localStorage
        salvarLocalStorage();

        // Atualiza a interface
        atualizarTudo();
    }

    /**
     * Função principal que atualiza toda a interface
     */
    function atualizarTudo() {
        renderizarTabela();
        atualizarCards();
    }

    // === 4. FUNÇÕES UTILITÁRIAS ===

    /**
     * Formata um número para o padrão de moeda BRL (R$ 1.234,56)
     * @param {number} valor O valor a ser formatado
     */
    function formatarMoeda(valor) {
        // Remove o sinal negativo para formatação
        const valorAbsoluto = Math.abs(valor);
        return valorAbsoluto.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }
    
    /**
     * Formata uma data do formato AAAA-MM-DD para DD/MM/AAAA
     * @param {string} dataString A data no formato AAAA-MM-DD
     */
    function formatarData(dataString) {
        const [ano, mes, dia] = dataString.split('-');
        return `${dia}/${mes}/${ano}`;
    }

    /**
     * Gera um ID numérico aleatório
     */
    function gerarID() {
        return Math.floor(Math.random() * 1000000);
    }

    // === 5. INICIALIZAÇÃO ===

    // Expõe a função de remover no objeto global 'App'
    // Isso é necessário para que o 'onclick' no HTML funcione
    window.App = {
        removerTransacao: removerTransacao
    };

    // Adiciona o "ouvinte" de evento para o formulário
    form.addEventListener('submit', adicionarTransacao);

    // Inicializa a aplicação exibindo os dados salvos
    atualizarTudo();
});