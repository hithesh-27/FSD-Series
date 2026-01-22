// create
let arr=["mohan","karna",1000,"raju"];
console.log(arr[2])

// update
arr[0]="raj"
console.log(arr[3])

// delete
delete arr[2]
console.log(arr[2])

// methods
console.log(arr.length)

let str=arr.join("*");
console.log(arr)
console.log(str)
// add at end
arr.push("hey")
console.log(arr)
// delete end
arr.pop();
console.log(arr)

// unshift add at the start
arr.unshift("check")
console.log(arr)

// shift
let delV = arr.shift();
console.log(arr+" and deleted value "+delV)

