for(let i = 1; i <=20; i++){
    console.log("Men darsda gaplashmayman("+
         i +" -marta)")
}
let son = 10
while(son >= 0){
    console.log(son)
    son--;
}
console.log("Raketa uchdi!")
for(let i = 2; i<=50; i += 2){
    console.log(i)
}
for(let i = 1; i <= 20; i++){
    if(i === 13)
        continue;
}
for(let i = 100; i >=0; i--){
    console.log("Quvvati:" + i + "%");
    if(i === 20){
        console.log("Telefon quvvati kam! Tizim o'chdi`" )
    }
}
let jami = 0
for(let i = 1; i <= 100; i++){
    jami = jami + i
}
console.log("1 dan 100 gacha sonlar yig'indisi:" + jami)