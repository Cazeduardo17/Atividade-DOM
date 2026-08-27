let titulo = document.querySelector("#titulo");
let tarefa = document.getElementById("tarefa");
let adicionarTarefa = document.getElementById("adicionarTarefa");
let destacarTarefa = document.getElementById("destacarTarefa");
let alterarTitulo = document.getElementById("alterarTitulo");
let lista = document.getElementById("lista");
let exemploTarefa = document.getElementById("exemploTarefa");

titulo.textContent = "Lista de Tarefas com JavaScript";

adicionarTarefa.addEventListener("click", function () {
  if (tarefa.value === "") {
    alert("Digite uma tarefa antes de adicionar.");
  } else {
    const texto = tarefa.value;

    const novaTarefa = document.createElement("li");

    novaTarefa.classList.add("tarefa");

    novaTarefa.textContent = texto;

    lista.appendChild(novaTarefa);

    const tarefas = document.querySelectorAll(".tarefa");

    tarefas.forEach(function (item) {
      // faça alguma coisa com item
    });

    tarefa.value = "";
  }
});

destacarTarefa.addEventListener("click", function () {
  const tarefas = document.querySelectorAll(".tarefa");

  tarefas.forEach(function (item) {
    item.style.fontWeight = "bold";
  });
});

alterarTitulo.addEventListener("click", function () {
  titulo.textContent = "Minhas tarefas de hoje";
});

exemploTarefa.addEventListener("click", function () {
  const texto = "Revisar conteúdo de DOM";

  const novaTarefa = document.createElement("li");

  novaTarefa.classList.add("tarefa");

  novaTarefa.textContent = texto;

  lista.appendChild(novaTarefa);
});
