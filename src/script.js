let oficinas = [
  {
    id: 1,
    nome: "Introdução à impressão 3D",
    categoria: "Tecnologia",
    vagas: 12,
    data: "2026-12-08",
    turno: "Manhã",
    cargaHoraria: 4,
    descricao: "Prepare um modelo simples para impressão.",
  },
  {
    id: 2,
    nome: "Prototipagem de interfaces",
    categoria: "Design",
    vagas: 18,
    data: "2026-12-10",
    turno: "Noite",
    cargaHoraria: 3,
    descricao: "Esboce as telas de um aplicativo.",
  },
];

function cadastrarOficina() {
  var nome = document.getElementById("nome").value;
  var categoria = document.getElementById("categoria").value;
  var data = document.getElementById("data").value;
  var descricao = document.getElementById("descricao").value;
  var turno = document.getElementById("turno").value;
  var vagas = document.getElementById("vagas").value
  var cargaHoraria = document.getElementById("carga-horaria").value


  if (!nome || !turno || !categoria || !data || !vagas || !cargaHoraria) {
    alert("OOO CABEÇÃO PREENCHE ALGUMA COISA AÍ!!!")
    return;
}



var novaOficina = {
  nome: nome,
  cargaHoraria: cargaHoraria,
  categoria: categoria,
  data: data,
  descricao: descricao,
  turno: turno,
  vagas: vagas,
}

oficinas.push(novaOficina);

mostrarOficina();

var nome = document.getElementById("nome").value = "";
  document.getElementById("categoria").value = "";
  document.getElementById("data").value = "";
  document.getElementById("descricao").value = "";
  document.getElementById("turno").value = "";
  document.getElementById("vagas").value = "";
  document.getElementById("carga-horaria").value = "";

}






function atualizar(nome) {
  var i = oficinas.findIndex(item => item.nome === nome);

  document.getElementById("nome").value = oficinas[i].nome
  document.getElementById("descricao").value = oficinas[i].descricao
  document.getElementById("categoria").value = oficinas[i].categoria
  document.getElementById("data").value = oficinas[i].data;
  document.getElementById("turno").value = oficinas[i].turno;
  document.getElementById("vagas").value = oficinas[i].vagas
  document.getElementById("carga-horaria").value = oficinas[i].cargaHoraria
  document.getElementById("botao-cadastrar").innerText = "Salvar";

}


function mostrarOficina(){

  const listaOficinasHtml = document.getElementById("lista-oficinas");




  
    listaOficinasHtml.innerHTML = "";
    for (var oficina of oficinas.reverse()) {
        const dataFormatada = oficina.data.split("-").reverse().join("/");
  
        listaOficinasHtml.innerHTML += `
           
            <li class="card">
                <span class="categoria">${oficina.categoria}</span>
                <h3 class="nome">${oficina.nome}</h3>
                <p class="detalhes">${dataFormatada}</p>
                <p class="vagas">${oficina.vagas}</p>
                <p class="descricao">${oficina.descricao}</p>
                <h3 class="carga">${oficina.cargaHoraria}</h3>
                <button type="button" onclick="deletar('${oficina.nome}')">Excluir</button>
            </li>
        `;
    }


}

function deletar(nome) {
  var querDeletar = confirm("DESEJA MESMO APAGAR A OFICINA " + nome);
  if (querDeletar === false) {
      return;
  }

  oficinas = oficinas.filter((item) => item.nome !== nome);
  mostrarOficina();
}

mostrarOficina()