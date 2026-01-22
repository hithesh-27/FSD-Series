let student={
    name:"Karan",
    course: "FSD",
    status: "pass",
    fees : "300000"
}

// for on loop is used for iteration over objects
for (let key in student){
    console.log(key+":"+student[key])
}
console.log(Object.keys(student))
console.log(Object.values(student))
console.log(Object.entries(student))

