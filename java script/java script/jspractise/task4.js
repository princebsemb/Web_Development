/*reverse the array without reverse function*/
let l=[1,2,3,4,5]
let final=[]
for (let v of l){
    console.log(v)
    final.unshift(v)
}
console.log(final)