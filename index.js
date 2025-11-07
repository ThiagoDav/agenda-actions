class Agenda {
  constructor() {
    this.contatos = [];
  }

  adicionar(nome, telefone) {
    this.contatos.push({ nome, telefone });
    return `Contato ${nome} adicionado!`;
  }

  listar() {
    return this.contatos;
  }
}

module.exports = Agenda;

if (require.main === module) {
  const agenda = new Agenda();
  console.log('Sistema de Agenda v1.0.0');
  console.log(agenda.adicionar('Joao', '123-4567'));
  console.log('Contatos:', agenda.listar());
}
