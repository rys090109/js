// const enxludean = function(num1, num2) {
//     return (num2===0) ? num1 : enxludean(num2, num1 % num2);
// }

// const enxludean = (num1, num2)=> {
//     return (num2===0) ? num1 : enxludean(num2, num1 % num2);
// }

const enxludean = (num1, num2)=> (num2===0) ? num1 : enxludean(num2, num1 % num2);


console.log(enxludean(78,66));