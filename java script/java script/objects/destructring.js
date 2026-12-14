let user={
    user_email:"chapraprince123@gmail.com",
    user_phone:23456,
    user_status:true,
    user_address:"purnea",
    1:20,
    user_name:{
        firstName:"prince",
        middleName:"kumar",
        lastName:"singh"
    }
}

//let {user_email,user_status}=user
//console.log(user_email)

let {user_address:address}=user
console.log(address)

//rest oprator
let {user_email,user_phone,...other}=user
console.log(user_email)
console.log(other)

let {user_name:{firstName,middleName,lastName}}=user
console.log(firstName,middleName,lastName)
