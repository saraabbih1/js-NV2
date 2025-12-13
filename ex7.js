// new Set(data)
const dataa = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
const data = new Set(dataa);
console.log(data);

// boucle + tableau temporaire
const datta = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
let temp=[];
for(let i=0;i<datta.length;i++){
    let found= false ;
    for(let j=0 ; j<datta.length;j++){
        if(datta[i]===temp[j]){
            found=true;
            break;
        }
    }
if(found===false){
    temp.push(datta[i]);
}

}
console.log(temp);