//.filter((v,i)=>i%2===0)
const dataa = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
 dataa.filter((v,i)=>i%2===0);
console.log(dataa);

// boucle 
const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
let paire=[];
for(let i =0; i<data.length;i++){
    if(i%2===0){
 paire.push(data[i]);
    }
}
console.log(paire);