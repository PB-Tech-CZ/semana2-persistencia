// Referências das telas
const telaLista = document.getElementById('tela-lista');
const telaNova = document.getElementById('tela-nova');
const modalExclusao = document.getElementById('modal-exclusao');

const listaTarefas = document.getElementById('lista-tarefas');
const inputTarefa = document.getElementById('input-tarefa');

let tarefaParaExcluir = null; // guarda qual tarefa apagar quando confirmar

// Navegação entre telas
document.getElementById('btn-nova-tarefa').addEventListener('click', () => {
  telaLista.classList.add('escondida');
  telaNova.classList.remove('escondida');
});

document.getElementById('btn-cancelar').addEventListener('click', () => {
  telaNova.classList.add('escondida');
  telaLista.classList.remove('escondida');
  inputTarefa.value = '';
});

// TODO 1: Ao clicar em "Salvar", pegar o texto do input e salvar no LocalStorage.
document.getElementById('btn-salvar').addEventListener('click', () => {
  // seu código aqui
});

// TODO 2: Função que lê o LocalStorage e desenha (renderiza) a lista na tela.
function renderizarTarefas() {
  // seu código aqui
}

// TODO 3: Quando clicar no botão de apagar de uma tarefa, abrir o modal de confirmação
document.getElementById('btn-cancelar-exclusao').addEventListener('click', () => {
  modalExclusao.classList.add('escondida');
  tarefaParaExcluir = null;
});

// TODO 4: Quando confirmar a exclusão, remover a tarefa do LocalStorage e re-renderizar a lista
document.getElementById('btn-confirmar-exclusao').addEventListener('click', () => {
  // seu código aqui
});

// TODO 5: Chamar renderizarTarefas() assim que a página carregar,
// pra mostrar as tarefas que já estavam salvas