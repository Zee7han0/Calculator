let numberButton = '';
let characters = ['+', '-', '÷', 'x']
let decimals = 0;



document.querySelectorAll('.grey, .orange')
  .forEach((button) => {

    button.addEventListener('click', () => {
      
      let clickedButton = button.innerText
      let lastdigit = numberButton.slice(-1);

      if (numberButton === '0') {
        if (!characters.includes(clickedButton)) {
          numberButton = '';
        }
      }

      if (characters.includes(lastdigit)) {

        if (characters.includes(clickedButton)) {
          numberButton = numberButton.slice(0, -1) + clickedButton;
          document.querySelector('.result-para').innerHTML = numberButton;
          return;
        }
      }

      numberButton += button.innerText;
      document.querySelector('.result-para').innerHTML = numberButton;

      if (characters.includes(clickedButton)) {
        decimals = 0;
      }

    })
  })



 document.querySelector('.decimal-button')
   .addEventListener('click', () => {
    if (decimals === 0) {
      numberButton = numberButton+'.';
      document.querySelector('.result-para').innerHTML = numberButton;
      decimals ++;
    }
   })



document.querySelector('.equal-button')
  .addEventListener('click', () => {

    let lastDigit = numberButton.slice(-1);
    if (characters.includes(lastDigit)) {
      document.querySelector('.result-para').innerHTML = 'Error';
      return;
    }

    let mathFormat = numberButton.replaceAll('x', '*').replaceAll('÷', '/');
    let result = Function(`return ${mathFormat}`)();
    
    document.querySelector('.result-para').innerHTML = result;
    numberButton = '0';
  })



document.querySelector('.js-ac-button')
  .addEventListener('click', () => {
    document.querySelector('.result-para').innerHTML = '0';
    numberButton = '0';
  })



document.querySelector('.js-ce-button')
  .addEventListener('click', () => {
    numberButton = numberButton.slice(0,-1)

    if (numberButton === '') {
      numberButton = '0';
    }
    
    document.querySelector('.result-para').innerHTML = numberButton;
  })



document.querySelector('.js-percentage-button')
  .addEventListener('click', () => {
    let currentNumber = parseFloat(numberButton);
    let percentageResult = currentNumber / 100;

    numberButton = percentageResult.toString();
    document.querySelector('.result-para').innerHTML = numberButton;
    decimals = 0;
  });