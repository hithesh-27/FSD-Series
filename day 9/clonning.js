let obj={
    name:"student",
    age:21,
    salary:"1.5L"
}

let copyObj=obj;
copyObj.name="Karan";
console.log(obj)
const {cloneDeep}=require('lodash')
let obj1={
    name:"iphone",
    price:1000,
    intro:function(){
        console.log(`${this.name} = ${this.price}`)
    },
    detail:{
        model:"14",
        store:"bangalore"
    }
}
// spread operator or Destructuring
let copyObj1={...obj1};
copyObj1.name="samsung"
console.log(obj1)
console.log(copyObj1)
copyObj1.intro()
copyObj1.detail.model=15;
console.log(obj1)

let copyObj2=Object.assign(obj1)
copyObj2.name="samsung"
console.log(obj1)

// stringyfy
let copyObj3=JSON.parse(JSON.stringify(obj1));
console.log(obj1)
copyObj3.name="samsung"
copyObj3.detail.model=15
console.log(obj1)
console.log(copyObj3)

let copyObj4=cloneDeep(obj1);
copyObj4.name="samsung"
copyObj4.detail.model=15
console.log(copyObj4)
console.log(obj1)