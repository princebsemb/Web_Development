/*find maximum value in the array*/
let l=[1,2,3,4,5,6,7]
let maxvalue=l[0]
for(let v of l){
    if(maxvalue<=v){
        maxvalue=v;
    }
    
}
console.log(maxvalue);