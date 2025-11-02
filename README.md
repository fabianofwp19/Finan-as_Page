# Painel Financeiro Pessoal

Um simples, porém moderno, painel de controle para finanças pessoais. Este projeto permite o rastreamento de entradas e saídas, com cálculo automático de saldo e armazenamento de dados persistente no navegador do usuário.

O layout é responsivo e se adapta ao tema (claro ou escuro) preferido do sistema.

### 🎨 Visualização

**[Recomendação: Tire um print da tela do projeto e adicione aqui!]**

(Exemplo de como adicionar uma imagem local no Markdown)
`![Prévia do Painel Financeiro](screenshot-dark.png "Visual do Painel de Controle - Modo Escuro")`

---

## ✨ Funcionalidades

* **Adicionar Lançamentos:** Formulário para registrar novas entradas (ganhos) ou saídas (despesas).
* **Atualização Automática:** Os cartões de "Entradas", "Saídas" e "Saldo" são recalculados instantaneamente.
* **Histórico de Lançamentos:** Tabela que lista todas as transações, com formatação de cor para fácil identificação.
* **Excluir Lançamentos:** Possibilidade de remover um lançamento individualmente.
* **Persistência de Dados:** Os dados são salvos no `localStorage` do navegador, para que não se percam ao fechar ou recarregar a página.
* **Tema Moderno (Dark/Light):** O design se adapta automaticamente ao tema do sistema operacional do usuário (`prefers-color-scheme`).

---

## 💻 Tecnologias Utilizadas

Este projeto é construído puramente com tecnologias web front-end:

* **HTML5:** Para a estrutura semântica do conteúdo.
* **CSS3:** Para a estilização moderna, incluindo Variáveis CSS, Grid Layout e Media Queries.
* **JavaScript (ES6+):** Para toda a lógica funcional, manipulação do DOM e interação com o `localStorage`.

---

## 🚀 Como Executar

Este é um projeto puramente front-end e não requer instalação de servidor ou dependências complexas.

1.  Certifique-se de que os três arquivos (`index.html`, `style.css`, `script.js`) estão na mesma pasta.
2.  Abra o arquivo `index.html` no seu navegador de preferência (Google Chrome, Firefox, Microsoft Edge, etc.).
3.  Pronto! Comece a adicionar seus lançamentos.

---

## ⚙️ Lógica da Aplicação (Como Funciona)

Toda a lógica da aplicação está contida no arquivo `script.js` e segue os seguintes passos:

1.  **Carregamento:** Ao abrir a página, o script tenta carregar um array de transações do `localStorage` (usando `localStorage.getItem('transacoes')`). Se não encontrar nada, ele começa com um array vazio.
2.  **Renderização:** As funções `atualizarCards()` e `renderizarTabela()` são chamadas para exibir os dados salvos (ou o estado inicial vazio) na tela.
3.  **Adição:** Ao submeter o formulário, um novo objeto de transação é criado (com um `id` único) e adicionado ao array de transações.
4.  **Remoção:** Ao clicar no botão 'X' de um item, a função `removerTransacao(id)` é chamada. Ela filtra o array, removendo o item com o `id` correspondente.
5.  **Salvamento:** Após qualquer adição ou remoção, o array de transações atualizado é convertido para texto (JSON) e salvo de volta no `localStorage` (usando `localStorage.setItem('transacoes')`), garantindo a persistência dos dados.

---

## 🔮 Próximos Passos (Possíveis Melhorias)

* [ ] Implementar um sistema de **categorias** para os lançamentos.
* [ ] Adicionar **gráficos** (ex: `Chart.js`) para visualização de gastos por categoria.
* [ ] Adicionar a funcionalidade de **editar** um lançamento existente.
* [ ] Criar um **Back-end** (com Node.js, por exemplo) e um banco de dados (SQL ou NoSQL) para salvar os dados na nuvem e permitir contas de usuário.