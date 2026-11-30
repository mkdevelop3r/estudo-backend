/*
 * Exercício 01 — Ficha do cliente
 *
 * Um sistema de cadastro guarda os dados de cada cliente em um objeto.
 * Você vai LER, ALTERAR e ADICIONAR informações nesse objeto.
 *
 * Novidade 1: um objeto pode ter OUTRO objeto dentro dele (veja "endereco").
 * Novidade 2: além do ponto (objeto.propriedade), dá para acessar uma
 *             propriedade com COLCHETES e o nome dela em texto: objeto["propriedade"].
 *             Isso é útil quando o nome da propriedade está guardado numa variável.
 *
 * 1. Exibir o nome do cliente.
 * 2. Exibir a cidade do cliente (ela está dentro de endereco).
 * 3. O cliente fez aniversário: mudar a idade para 30.
 * 4. Adicionar uma propriedade nova, telefone, com o valor "71 99999-0000".
 * 5. Usando a variável campo (já criada abaixo), exibir o valor dessa
 *    propriedade do cliente — sem escrever ".email".
 * 6. Exibir o objeto cliente inteiro no final.
 *
 * Regras: não criar um objeto novo (altere o que já existe),
 *         não escrever "Marina", "Salvador" ou o e-mail dentro do console.log
 *         — os valores precisam vir do objeto.
 *
 * Saída esperada:
 * Marina
 * Salvador
 * marina@exemplo.com
 * {
 *   nome: 'Marina',
 *   idade: 30,
 *   email: 'marina@exemplo.com',
 *   endereco: { cidade: 'Salvador', bairro: 'Barra' },
 *   ativo: true,
 *   telefone: '71 99999-0000'
 * }
 */

const cliente = {
  nome: "Marina",
  idade: 29,
  email: "marina@exemplo.com",
  endereco: {
    cidade: "Salvador",
    bairro: "Barra",
  },
  ativo: true,
};

const campo = "email";

// Sua solução:

console.log(cliente.nome)
console.log(cliente.endereco.cidade)
console.log(cliente[campo])
cliente.idade = 30
cliente.telefone = '71 99999-0000'
console.log(cliente)
