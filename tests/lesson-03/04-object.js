//1
let car = {
    make : "Toyota",
    model : "Corolla",
    year : 2021
};
console.log (car.year);

//2
let person = {
    name : "Andrea",
    address : {
        street : "Thanh Binh",
        city : "Ha Noi",
        country: "Viet Nam"
    }
}
console.log (person.address.street);   

//3
let student = {
    name : "Anh",
    grades : {
        math : 9,
        english : 10
    }
}
student["grades"]["math"] = 8;
console.log(student["grades"]["math"]);

//4
let settings = {
    volume : 1,
    brightness : 2
}
settings["volume"] = 5;
console.log(settings);

//5
let bike = {};
bike["colour"] = "white";
console.log(bike);

//6
let employee = {
    name : "Clara",
    age : 34
};
delete employee.age;
console.log (employee);

//7
let school = {
    classA : ["An", "Binh", "Chau"],
    classB : ["Dao", "Huong", "Giang"],
};