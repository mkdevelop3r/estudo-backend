/*
 * Exercício 03 — Boletim da turma
 *
 * Uma escola guarda os alunos num array de objetos. Cada aluno tem:
 *   - um ARRAY de notas dentro dele;
 *   - um OBJETO turma dentro dele.
 * A secretaria quer um boletim mais simples, só com o que interessa.
 *
 * Novidade: até agora o map() devolvia um número ou um texto por item.
 * Aqui ele vai devolver um OBJETO NOVO para cada aluno.
 * E, para calcular a média, você vai precisar de um reduce() DENTRO do map().
 *
 * 1. Criar uma constante chamada boletim com map(), a partir de alunos.
 * 2. Para cada aluno, retornar um objeto novo com TRÊS propriedades:
 *      nome  → o nome do aluno
 *      turno → o turno da turma dele (está dentro de turma)
 *      media → a média das notas dele
 * 3. Média = soma das notas ÷ quantidade de notas.
 *    Use reduce() para a soma e length para a quantidade.
 * 4. Exibir boletim com console.log().
 * 5. Exibir também o array alunos e conferir que ele NÃO mudou.
 *
 * Regras: não usar for, não escrever nenhuma média na mão,
 *         não alterar o array alunos (não adicionar media nos alunos originais).
 *
 * Saída esperada:
 * [
 *   { nome: 'Ana', turno: 'manhã', media: 8 },
 *   { nome: 'Bruno', turno: 'noite', media: 6 },
 *   { nome: 'Carla', turno: 'manhã', media: 9 }
 * ]
 * (e depois o array alunos igual ao original)
 *
 * Antes de codar, responda no papel, só para a Ana:
 *   - qual é a soma das notas dela?
 *   - quantas notas ela tem?
 *   - como fica o objeto que o map devolve para ela?
 */

const alunos = [
  { nome: "Ana", notas: [8, 7, 9], turma: { codigo: "ADS1", turno: "manhã" } },
  { nome: "Bruno", notas: [6, 5, 7], turma: { codigo: "ADS2", turno: "noite" } },
  { nome: "Carla", notas: [10, 9, 8], turma: { codigo: "ADS1", turno: "manhã" } },
];

// Sua solução:
const turnoSeguro = alunos?.turma?.turno;

const boletim = alunos.map(function(aluno,turno_A,media){
  return{
    aluno: aluno.nome,
    turno: turno_A.turnoSeguro,
  }
})

console.log(boletim)