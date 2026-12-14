/*for(let i=1;i<=10;i++){
    console.log(i);
}*/
/*let i=1;
while(i<=10){
    console.log(i);
    i=i+1;
}*/
/*let i=20;
do{
    console.log(i);
    i++;
} while(i<=14);*/

/*for(let i=0;i<=5;i++){
    for(let j=0;j<=i;j++){
        console.log(i);
    }
}*/


//break statement
/*for(let i=1;i<=10;i++){
    if (i==5){//when condition satisfy i exit from loop
        break;
    }
    console.log(i)
}*/
/*output
1
2
3
4
*/


//continue statement
for(let i=1;i<=10;i++){
    if(i%2==0){
        continue;//skip the  interation 
    }
    console.log(i)
}
/*
1
3
5
7
9
*/