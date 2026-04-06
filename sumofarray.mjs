// 포문을 이용해서 배열의 합계 구하기
// function sumOfArray(arr) {
//     let sum = 0;
//     for(let i=0; i<arr.length; i++){
//         sum += arr[i];
//     }
//     return sum;
// }

// 재귀함수를 이용해서 배열의 합계 구하기
function sumOfArray(arr) {
    if(arr.length === 1) return arr[0];
    return arr[arr.length-1]+sumOfArray(arr.slice(0,-1));
}
let arr=[1,2,3,4,5];
console.log(sumOfArray(arr));

