//singleton 
//object.create constructor ki tarah kaam karta hai
//const tinderuser = new Object()
const tinderuser = {}
tinderuser.id = "123sf"
tinderuser.name="ssamy"
//console.log(tinderuser);

const regularuser = {
    email:"dd@gmailcom",
    fullname: {
        userfullname:{
            firstname:"hitesh"
        }
    }
}
//console.log(regularuser.fullname.userfullname.firstname);

const object1 = {1:"a",2:"b"}
    const object2= {1:"a",2:"b"}

//const obj3 = object.assign({}, object1,object2)
const obj3 = {...object1, ...object2}
//console.log(obj3);

const users = {
    id : 1,
    email :"hh@gmail.com"
}
console.log(users[0].id);
//console.log(tinderuser);

//console.log(Object.keys(tinderuser));
//console.log(Object.values(tinderuser));




//object literal

const mySym = Symbol("Key1")

const jsuser = {
    name : "hitesh",
    [mySym]:"myKey1",
    age : 13,
    location : "jo",
    isLoggedIn : false,
    LastLoggedinDays: ["Monday","Saturday"]
}

//console.log(jsuser.age);
//console.log(jsuser[mySym]);
//console.log(jsuser["age"]);
//myarr = ["h","i"]

jsuser.name="pp"
//Object.freeze(jsuser)
jsuser.name = "hitesh"
//console.log(jsuser);

jsuser.greeting = function(){
    //console.log(`hello,${this.name}`);
    
}

//console.log(jsuser.greeting()); //jab method ko define karta hai to value aati hai undefined