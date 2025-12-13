//filter() (deux fois)
const dataa = [12, 5, 8, 12, 44, 5, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
const paire = dataa.filter(n=>n%2===0);
const impaire = dataa.filter(n=>n%2!=0);
console.log("paire:"+ paire);
console.log("impaire" + impaire);

//boucle 

const dattaa = [12, 5, 8, 12, 44, 5, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
let pairee =[];
let impairee=[];
for (let i =0;i<dataa.length;i++){
    if(dataa[i]%2===0){
        paire.push(dataa[i]);
    }
    else{
        impaire.push(dataa[i]);
    }
}
console.log(paire);
console.log(impaire);