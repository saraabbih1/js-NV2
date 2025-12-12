//mapstring
const dataa = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
const strng = dataa.map(n=>n.toString());
console.log(strng);
//boucle+string
const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
let strn=[];
for(let i=0 ; i<data.length;i++){
    strn.push(String(data[i]));
   
}
console.log(strn);