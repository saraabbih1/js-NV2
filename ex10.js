//.slice(-5)
const dataa = [12, 5, 8, 12, 44, 5, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
const der = dataa.slice(-5);
console.log(der);
//boucle inverse 
const data = [12, 5, 8, 12, 44, 5, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
let dern=[];
for(let i=data.length-1;i>data.length-6;i--){
    dern.push(data[i]);
}
console.log(dern);