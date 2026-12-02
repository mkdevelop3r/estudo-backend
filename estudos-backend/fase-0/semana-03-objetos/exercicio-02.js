/*
 * Exercício 02 — Relatório de pedidos
 *
 * Um delivery guarda os pedidos do dia num array de objetos — exatamente
 * o formato que uma API costuma devolver. O gerente quer um relatório
 * só dos pedidos ENTREGUES.
 *
 * Novidade: agora você vai usar filter(), map() e reduce() no MESMO
 * exercício, um depois do outro. O resultado de um vira a entrada do próximo.
 *
 * 1. Criar uma constante entregues com filter(): só os pedidos com
 *    status "entregue". V
 * 2. Criar uma constante nomesDosClientes com map(), a partir de entregues:
 *    só o nome do cliente de cada pedido. V
 * 3. Criar uma constante faturamento com reduce(), a partir de entregues:
 *    a soma dos valores. V
 * 4. Exibir as três constantes com console.log(), nesta ordem. V
 * 5. Exibir uma última linha no formato:
 *    "3 pedidos entregues, faturamento de R$ 155"
 *    (o 3 e o 155 precisam vir das suas constantes — dica: todo array
 *    tem a propriedade length, que diz quantos itens ele tem).
 *
 * Regras: não usar for, não escrever nomes, 3 ou 155 na mão,
 *         não alterar o array pedidos.
 *
 * Saída esperada:
 * [
 *   { id: 1, cliente: 'Ana', valor: 50, status: 'entregue' },
 *   { id: 3, cliente: 'Carla', valor: 80, status: 'entregue' },
 *   { id: 5, cliente: 'Elisa', valor: 25, status: 'entregue' }
 * ]
 * [ 'Ana', 'Carla', 'Elisa' ]
 * 155
 * 3 pedidos entregues, faturamento de R$ 155
 */

const pedidos = [
  { id: 1, cliente: "Ana", valor: 50, status: "entregue" },
  { id: 2, cliente: "Bruno", valor: 30, status: "cancelado" },
  { id: 3, cliente: "Carla", valor: 80, status: "entregue" },
  { id: 4, cliente: "Diego", valor: 45, status: "pendente" },
  { id: 5, cliente: "Elisa", valor: 25, status: "entregue" },
];

// Sua solução:

const entregues = pedidos.filter(function(P_entregues) {
  return P_entregues.status === "entregue"
});

const nomesDosClientes = entregues.map(function(clientes){
 return clientes.cliente
});

const faturamento = entregues.reduce(function(acumulador,pedido_cliente){
  return pedido_cliente.valor + acumulador
},0);

const totalpedidos = entregues.length

//----------------------------------------//

console.log(entregues)
console.log(nomesDosClientes)
console.log(faturamento)
console.log(`${totalpedidos} pedidos entregues, faturamento de R$ ${faturamento}`)