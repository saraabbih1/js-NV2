//sort
const dataa = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
const croiss = dataa .sort((a,b)=>a-b);
console.log(croiss);
//buble boucle
const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
for (let i = 0;i<data.length-1;i++){
    for (let j=0 ; j<data.length-1-i;j++){
        if(data[j]>data[j+1]){
            let temp = data[j];
            data[j]=data[j+1];
            data[j+1]=temp;
        }
    }
}
confirmnsole.log(data);