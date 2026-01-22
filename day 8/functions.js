function add(a,b){
    console.log(a+b);
}
function mul(a,b){
    return a*b;
}
add(4,5)
add(6,8)
let multi=mul(5,8)
console.log(multi)

// function expression
const sub=function(a,b){
    return a-b;
}
let subtract=sub(9,4)
console.log(subtract)

// arrow function
let div=(a,b)=>a/b;
let division = div(4,2);
console.log(division)

let fullname = function(fname,lname){
    console.log(fname+lname)
}
fullname("Hithesh ","Gowda")

let fullname1 = function(fname,lname="sir"){
    console.log(fname+lname)
}
fullname1("Hithesh ")

let intro=(name,course,age)=>{
    console.log("My name is "+name+" and i am doing "+course+", I am "+age+" Years old")
    console.log(`Hey my name is ${name} and iam doing ${course} and iam ${age} years old`)
}
intro("Hithesh","Full Stack",22)