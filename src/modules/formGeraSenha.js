import createPassword from './geradores';

const passwordGenerated = document.querySelector('.senha-gerada');
const qtdCharacters = document.querySelector('.qtd-caracteres');
const chkUpperCase = document.querySelector('.chk-maiusculas');
const chkLowerCase = document.querySelector('.chk-minusculas');
const chkNumber = document.querySelector('.chk-numeros');
const chkSymbols = document.querySelector('.chk-simbolos');
const generatePassword = document.querySelector('.gerar-senha');

export default () => {
  generatePassword.addEventListener('click', () => {
    passwordGenerated.innerHTML = generated();
  });
};

function generated() {
  const password = createPassword(
    qtdCharacters.value,
    chkUpperCase.checked,
    chkLowerCase.checked,
    chkNumber.checked,
    chkSymbols.checked
  );

  return password || 'Nada selecionado.';
}
