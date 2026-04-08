let gender = prompt("erkak yoki ayol")
let age = 22
let hasMoney = true
if((gender === "erkak" && age > 21 && hasMoney) || (gender === "ayol" && age > 18)){
    console.log("Kirishingiz mumkun! Music time!")
}else{
    console.log("Uzr, siz kira olmaysiz")
}