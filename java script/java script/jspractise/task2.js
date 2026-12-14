
/*remove duplicate elemets from the array*/
let l=[1,1,2,2,3,3,3,4,5,6]
let finalarray=[]
for (let v of l){
    if(!finalarray.includes(v)){
        finalarray.push(v)
    }
    
}
for (let v of finalarray){
    console.log(v)
}
