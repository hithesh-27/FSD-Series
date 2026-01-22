try {
    let a=0;
    let b=5;
    if(a==0 || b==0){
        throw new Error("cant use zero in divison")
    }
    console.log(a/5)
} catch (error) {
    console.log(error)
}finally{
    console.log("hey i am finally")
}
console.log("Hey")