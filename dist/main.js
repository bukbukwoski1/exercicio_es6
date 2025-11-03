const alunos = [{
  nome: 'Tiago',
  nota: 10
}, {
  nome: 'Samille',
  nota: 9
}, {
  nome: 'Tony',
  nota: 5
}, {
  nome: 'Virlania',
  nota: 7
}, {
  nome: 'Raul',
  nota: 4
}];
const aprovados = alunos.filter(alunos => alunos.nota >= 6);
aprovados.forEach(alunos => console.log(`${alunos.nome} está aprovado(a) com a nota de ${alunos.nota}.`));
const reprovados = alunos.filter(alunos => alunos.nota < 7);
reprovados.forEach(alunos => console.log(`${alunos.nome} está reprovado(a) com a nota de ${alunos.nota}.`));
console.log(`Total de aprovações: ${aprovados.length}`);
console.log(`Total de reprovações: ${reprovados.length}`);