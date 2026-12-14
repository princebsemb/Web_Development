//function scoped
var x=10;
function example(){
    var x=4;
    console.log(x);
}
example();//output=4
console.log(x)//ouqtside of function
//globally scoped

//Reassignment using var
var y=5;
console.log(y)//output=5
y="prince";
console.log(y)//output=prince

//Redefined using var
var y="my friend"
console.log(y)//output=my friend
var y=56;//redefined
console.log(y)//output=56
