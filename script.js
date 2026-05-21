const button = document.querySelector('.button-addTask')
const input = document.querySelector('.input-task')
const listaCompleta = document.querySelector ('.list-tasks')

let minhaLista = []

function adicionarTarefa (){
    minhaLista.push({
        tarefa: input.value, 
        concluida: false
    })
    input.value = ''
    mostrarTarefa()
} 

function mostrarTarefa(){
    let novaLi = ''

    minhaLista.forEach((item, posicao) => {
        novaLi = novaLi + `

        <li class="task ${item.concluida && "done"}">
                <img src="img/checked.png" alt="check-tarefa" onclick="concluirTarefa(${posicao})">
                <p>${item.tarefa}</p>
                <img src="img/trash.png" alt="tarefa-lixo" onclick="deletarItem(${posicao})">
                
         </li>`
    })
listaCompleta.innerHTML = novaLi
localStorage.setItem('lista', JSON.stringify(minhaLista))
}

function concluirTarefa (posicao){
    minhaLista [posicao].concluida = !minhaLista [posicao].concluida
    mostrarTarefa()

}

function deletarItem (posicao){
    minhaLista.splice(posicao, 1)
    mostrarTarefa()
}

function recarregarTarefas (){
    const taresfasDoLocalStorage = localStorage.getItem('lista')
    if(taresfasDoLocalStorage){

    minhaLista = JSON.parse (taresfasDoLocalStorage)
 }

    mostrarTarefa()
}

recarregarTarefas()
button.addEventListener('click', adicionarTarefa);u