//.map(n=>n*n)
const dataa = [12, 5, 8, 12, 44, 5, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
const carre = dataa.map(n=>n*n);
console.log(carre);
// boucle 
const data = [12, 5, 8, 12, 44, 5, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
for (let i=0;i<data.length;i++){
   data[i]= Math.sqrt(data[i]);
}
console.log(data);