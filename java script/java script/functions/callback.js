function add(num1,num2){
    return num1+num2
}

function min(num1,num2){
    return num1-num2
}

function calculate (num1,num2,callback){
    console.log(num1)
     console.log(num2)
      console.log(callback(num1,num2))

}

calculate(10,30,add)
calculate(30,10,min)