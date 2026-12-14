let user={
    user_email:"chapraprince123@gmail.com",
    user_phone:23456,
    user_status:true,
    user_address:"purnea",
    1:20
}
console.log(user)

console.log(user.user_email)
console.log(user.user_address)
console.log(user.user_status)

console.log(user[1])
console.log(user['user_phone'])


user.age=30
user.user_email="prince1234@gmail.com"
user['user_status']=false

console.log(user)
