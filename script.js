// // catch aal the id's
//  const balance=document.getElementById('balance');

//  const income=document.getElementById('income');

//  const form= document.getElementById('form');

//  const descinput= document.getElementById('text');

//  const amoutInput = document.getElementById('amount');

//  const list = document.getElementById('list');

//   // form selection 
//   form .addEventListener('submit', function(e){
//   // page reload rokna
//   e.preventDefault();

// // ab js ko pta chl gya ki 2 input box h pr jo data h js usko nhi catch kr payega , ab woh batana hoga 

//   const desc= descinput.value
// // input hamesha string hota hai
// // but hume math karni hai (add/subtract)
//   const amout= Number(amoutInput.value)


// // object bnya kyu yeah pack kr dega things ko
//    const transaction = {
//     id: Date.now(),
//     text: text,
//     amount: amount
//   };

//   // Ab jo object tumne banaya hai, usko ek list (array) me daalna hai.ek se zyada transactions aayenge sabko ek jagah store karna hoga


//   })
// catch all the id's
const balance = document.getElementById('balance');
const income = document.getElementById('income');
const form = document.getElementById('form');
const descinput = document.getElementById('text');
const amountInput = document.getElementById('amount');
const list = document.getElementById('list');

// STEP: array banaya (IMPORTANT)
let transactions = [];

// form selection 
form.addEventListener('submit', function (e) {

  // page reload rokna
  e.preventDefault();

  // input values
  const text = descinput.value;
  const amount = Number(amountInput.value);

  // object
  const transaction = {
    id: Date.now(),
    text: text,
    amount: amount
  };

  // array me add
  transactions.push(transaction);

  // UI update
  addTransactionToDOM(transaction);
  updateValues();

  // input clear
  descinput.value = "";
  amountInput.value = "";
});


// UI me show karna
function addTransactionToDOM(transaction) {

  const li = document.createElement("li");

  const sign = transaction.amount < 0 ? "-" : "+";

  li.innerHTML = `
    ${transaction.text}
    <span>${sign}₹${Math.abs(transaction.amount)}</span>
    <button onclick="removeTransaction(${transaction.id})">x</button>
  `;

  list.appendChild(li);
}


// balance + income calculate
function updateValues() {

  const amounts = transactions.map(t => t.amount);

  const total = amounts.reduce((acc, item) => acc + item, 0);

  const incomeTotal = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => acc + item, 0);

  balance.innerText = total;
  income.innerText = incomeTotal;
}


// delete function
function removeTransaction(id) {

  transactions = transactions.filter(t => t.id !== id);

  list.innerHTML = "";

  transactions.forEach(addTransactionToDOM);

  updateValues();
}