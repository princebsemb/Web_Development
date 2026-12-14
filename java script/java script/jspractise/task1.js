/*find common element*/
const a=[1,2,3,4]
const b=[3,4,5,6]
for(let v of a){
    if(b.includes(v)){
        console.log(v)
    }
}