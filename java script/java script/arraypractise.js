let arr=[1,2,3,4,5];
console.log(arr);
let a=new Array(1,2,3,4,5);
console.log(a);
for(let i=0;i<a.length;i++){
    console.log(a[i])
}
a.push(23);
console.log(a);
a.unshift(20)
console.log(a)
arr.splice(-arr.length,5,30,50);
console.log(arr)

a=`prince 

kumar is 
a `
console.log(a)