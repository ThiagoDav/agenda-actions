const Agenda = require('./index.js');

const agenda = new Agenda();
agenda.adicionar('Maria', '999-8888');

const contatos = agenda.listar();

if (contatos.length === 1 && contatos[0].nome === 'Maria') {
  console.log('Testes passaram!');
  process.exit(0);
} else {
  console.log('Testes falharam!');
  process.exit(1);
}
