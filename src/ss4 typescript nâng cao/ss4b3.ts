interface Student {
    name: string,
    age: number,
    email: string
}
const show = (user: Student) =>{
    console.log(` Tên tôi là ${user.name}, tôi ${user.age} tuổi và email của tôi là ${user.email}`);
}
let student: Student = {
    name: "Nguyễn Mạnh Thắng",
    age: 19,
    email: "a@gmaiil.com"
}
show(student)