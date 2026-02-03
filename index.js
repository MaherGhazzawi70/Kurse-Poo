let obj = {
    name: "Toto",
    code: "MATH101",
    stadt : "Berlin",
    admin: true,

    HalloSagen: function(){
        console.log("Hallo Welt! " + this.name);
    } 
};
console.log(typeof obj);
let array = [1,2,3,4,5];
console.log(typeof array);
console.log( typeof document.body);
delete obj.code;
obj.name = "MOTO";
// console.log(obj);
// console.log("code" in obj);
// for(let key in obj){
//     console.log(key + " : " + obj[key]);
// }
console.log(obj.HalloSagen());
const keys = Object.keys(obj);
const values = Object.values(obj);
// console.log(values);
// console.log(keys);
const entries = Object.entries(obj);
console.log(entries);
const obj2 = {
    height: "1m70",
    gewicht: "75kg"
}
const fusion = Object.assign(obj, obj2);
console.log(fusion);
const freez = Object.freeze(obj);
obj.name = "Toto2";
console.log(obj.name);
const obj3 = {
    name: "Totorino",
    age: 30,
    admin: false
}
Object.freeze(obj3)
obj3.name = "Tortofino";
obj3.age = 40;
console.log(obj3.name);
console.log(obj3.age);
const obj4 = {
    name: "Tororo",
    age: 34,
    admin: false
}
// seal ist eine Methode die verhindert 
// das neue Attribute hinzugefügt oder entfernt 
// werden können. Also wenn ich es aktiviere, dann Eror. 
// Object.seal(obj4);

obj4.name = "Tururu";
obj4.age = 45;
Object.assign(obj4, {gamer: true});
console.log(obj4);
// fonction Constructor
function User(name, age, admin){
    this.name = name;
    this.age = age;
    this.admin = admin;
    this.getinfo = function(){
        console.log(this.name + " ist " + this.age + " Jahre alt und admin ist : " + this.admin);  
    }
}
const user1 = new User("Tutu", 28, true);
const user2 = new User("Tata", 35, false);
console.log(user1.getinfo());
console.log(user2.getinfo());
function User3(name,city){
   return{
    name,
    city
   }
}
const user4 = User3("Maher", "Tunis");
console.log(user4);
class UserData{
    constructor(name, age, admin){
        this.name = name;
        this.age = age;
        this.admin = admin;
    }
}
const user5 = new UserData("Lolo", 29, true);
console.log(user5);










