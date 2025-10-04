
let arr = [
    [5, 7, 9],
    [3, 2, 6],
    [4, 7, 3]
];

function dimational(arry) {

    let sum = 0;
  

    let low = arry[0];

    for (i = 0; i < low.length; i++) 
    {
        sum += arr[i][i]
    }
    return sum;
    
}

console.log(dimational(arr));



// let sum = 0;
// let i = 0;
// for (let col of arr[0]) {
//     sum += col[i];
//     i++;
// }
// console.log(sum);

// let sum = 0;
// for (i = 0; i < arr.length; i++) {
//     sum += arr[i][i]
// }
// console.log(sum);
