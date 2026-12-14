let vowelcount=(s)=>{
    let count=0
    for(let v of s){
        if(vowel.includes(v)){
            console.log(v)
            count++
        }
    }
   return count
}

let s="muskan"
let vowel="aeiouAEIOU"
let count=0
console.log(vowelcount(s))
