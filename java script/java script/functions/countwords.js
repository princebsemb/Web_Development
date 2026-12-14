/*let countwords=(sen)=>{
    return sen.split(" ").length


}

let sen="i am prince kumar"
console.log(countwords(sen))*/

function checkwords(sen){
    let word=1
    for(let v of sen){
        if(v==" "){
            word++
        }
    }
    return word
}
let sen="welcome to my world"
console.log(checkwords(sen))