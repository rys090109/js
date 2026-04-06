// for문을 이용해서 상향식 방법
// function factorial(number){
//     let sum = 1;
//     for(let i=1; i<=number; i++){
//         sum *= i;
//     }
//     return sum;
// }

// console.log(factorial(5));

// 재귀함수를 이용해서 하향식 방법
function factorial(number){
    if(number === 1) return 1;
    return number * factorial(number - 1);
}

console.log(factorial(5));
