"use strict";
const show = (user) => {
    console.log(` Tên tôi là ${user.name}, tôi ${user.age} tuổi và email của tôi là ${user.email}`);
};
let student = {
    name: "Nguyễn Mạnh Thắng",
    age: 19,
    email: "a@gmaiil.com"
};
show(student);
