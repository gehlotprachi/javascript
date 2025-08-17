//primitive data type
// 7 : string, number, boolean,null,undefined,symbol,bigint

const score = 100
const scorevalue = 100.3

const isLoggedIn = false
const outsideTemp = null
let usermail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

//reference data type
//array //object,function

const hero = ["pp","ff"]
let myobj={
    name:"oo",
    age:33
}

const myfun= function(){

}

console.log(typeof outsideTemp);
console.log(typeof myfun);

//https://262.ecma-international.org/5.1/#sec-11.4.3