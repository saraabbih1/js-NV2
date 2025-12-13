//.slice(0,5)

const dataa = [12, 5, 8, 12, 44, 5, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
const prem= dataa.slice(0,5);
console.log(prem);
//boucle + push 
const datta = [12, 5, 8, 12, 44, 5, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
premiers=[];
for(let i =0;i<5;i++){
    premiers.push(datta[i]);
}
    console.log(premiers);