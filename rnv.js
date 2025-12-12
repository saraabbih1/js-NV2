//.reverse()

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
const renv = data.reverse();
console.log(renv);
//boucle+swap
const dataa = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
let start = 0;
let end = dataa.length-1;
while(start<end){
    let remp = dataa[start];
    dataa[start]=dataa[end];
    dataa[end]=remp;

    start++;
    end --;
}
console.log(dataa);
