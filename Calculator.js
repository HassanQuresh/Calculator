let calculation = localStorage.getItem('calculation') || '';
displayCalculation();
function updateCalculation(char){
  calculation+=char;
  displayCalculation();
  localStorage.setItem('calculation',calculation);
};
function displayCalculation(){
  document.querySelector('.calculation').innerHTML = `${calculation}`;
};
function evaluate(){
  calculation = eval(calculation);
  displayCalculation();
  localStorage.setItem('calculation',calculation);
};
document.querySelector('.eql').addEventListener('click',evaluate);
function resetCalculation(){
  calculation = '';
  localStorage.removeItem('calculation');
  displayCalculation();
};
