function osszeadasTestLista() {
const tesztEsetek = [
{ n: 0, vart: 0, szoveg: "nem müködik 0val"},
{ n: 32682, vart: 21, szoveg: "Nagy egész szám"},
{ n: -12, vart: 0, szoveg: "- számmal nem mükszik"}
];
for (let index = 0; index < tesztEsetek.length; index++) {
let eredmeny = osszeadas(tesztEsetek[index].n);
console.assert(eredmeny === tesztEsetek[index].vart, tesztEsetek[index].szoveg
+ "Várt: "+tesztEsetek[index].vart+ "Kapott: "+eredmeny)
}
}
osszeadasTestLista();


import { prim } from "../fuggvenyek.js";

function primTestLista() {
const tesztEsetek = [
{ n: 4, vart: false, szoveg: "4 valahogy prím lett"},
{ n: 7, vart: true, szoveg: "egyjegyű pozitív prím szám"},
{ n: -11, vart: false, szoveg: "- számmal nem mükszik"},
{ n: 2, vart: true, szoveg: "Páros prímmel nem jó"},
{ n: 0, vart: false, szoveg: "0 nem lehet prím"}
];
for (let index = 0; index < tesztEsetek.length; index++) {
let eredmeny = prim(tesztEsetek[index].n);
console.assert(eredmeny === tesztEsetek[index].vart,
tesztEsetek[index].szoveg + " Várt: " +
tesztEsetek[index].vart + " Kapott: " + eredmeny)
}
console.log("lefutott")
}
primTestLista()