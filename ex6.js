//.findIndex()
const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
const index=data.findIndex(n=>n===28);
console.log(index);
//boucle
const dataa = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
for(var i=0;i<dataa.length;i++){
    if(dataa[i]===28){
        break;
    }
}
console.log(i);
