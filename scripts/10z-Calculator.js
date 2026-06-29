let calculation = JSON.parse(localStorage.getItem('calculation'));

display()

function display() {
  document.querySelector('.js-display').innerHTML = calculation;
}


function updateCalculation(value) {
  
  if (value === '=') {
    calculation = eval(calculation)
    display();
  } else if (value === 'Clear') {
    calculation = '';
    display();
  } else {
    calculation += value;
    display();
  }

  localStorage.setItem('calculation', JSON.stringify(calculation));

}