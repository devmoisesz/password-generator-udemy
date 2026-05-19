const rand = (min, max) => Math.floor(Math.random() * (max - min) + min);
const createUpperCase = () => String.fromCharCode(rand(65, 91));
const createLowerCase = () => String.fromCharCode(rand(97, 123));
const createNumber = () => String.fromCharCode(rand(48, 58));
const symbols = ',.;~^[]{}!@#$%*()_+=-';
const createSymbols = () => simbolos[rand(0, simbolos.length)];

export default function createPassword(qtd, uppercase, lowercase, number, symbols) {
  const passwordArray = [];
  qtd = Number(qtd);

  for(let i = 0; i < qtd; i++) {
    uppercase && senhaArray.push(geraMaiuscula());
    lowercase && senhaArray.push(geraMinuscula());
    number && senhaArray.push(geraNumero());
    symbols && senhaArray.push(geraSimbolo());
  }

  return passwordArray.join('').slice(0, qtd);
}
