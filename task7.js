/*
7. A matrix is an array of arrays, representing a grid with rows and columns. Use this task to experiment with matrices!
    * Can you add a single number to an existing row?
    * Can you add a whole new row of numbers?
    * Can you remove a single number from a single row?
    * Can you reverse one of the rows without affecting the others
*/

const arr = [
    [0,1,2,3,4,5,6,7,8,9],
    [10,11,12,13,14,15,16,17,18,19],
    [20,21,22,23,24,25,26,27,28,29]
  ]
  
  console.log(arr);
  // Type your code below this line!
  
  // añadir un numero a una columna existente

  arr[0][0] = 30;
  console.log(arr);

  // añadir toda una columna

 let newRow = [30,31,32,33,34,35,36,37,38,39,40];

arr.push(newRow);
console.log(arr);

// eliminar un elemnto de una fila

arr[0].splice(0,1);
console.log(arr);
  

// revertir una fila

arr[1].reverse();
console.log(arr)
  // Type your code above this line!