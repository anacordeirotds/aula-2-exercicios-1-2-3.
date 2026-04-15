//Aula 2 exercicio 1

function calcularMedia(a, b, c) {
  return (a + b + c) / 3;
}
let media = calcularMedia(70, 60, 50);
console.log('A média é', media);

//exercico 02
// verificando maior numero
function maiorNumero(n1, n2) {
  if (n1 > n2) {
    console.log('O numero n1 é maior que n2');
  } else {
    console.log('O numero n2 é maior que n1');
  }
}
let NumeroMaio = maiorNumero(1, 2);

//exercico 03
// retornar numero positivo ou negativo
function verificar(n1) {
  if (n1 > 0) {
    console.log('O n1 numero é positivo');
  } else {
    console.log('O numero é negativo');
  }
}
let Verificação = verificar(1);
