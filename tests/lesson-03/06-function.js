//1
function multiply (a, b){
    return (`${a} x ${b} = ${a*b}`);
};
console.log(multiply(2,3));
console.log(multiply(5,10));

//2
function findMin (a,b,c){
    let minNum = a;
    if (a>b){
        minNum = b;
    }
    if(minNum>c){
        minNum = c;
    }
    return (`So nho nhat trong 3 so ${a}, ${b}, ${c} la ${minNum}`);
};
console.log (findMin(9,8,9));
console.log (findMin(5,8,4));

//3
function getTopStudents (students, threshold){
    let result = [];

    for (let i=0; i<students.name.length; i++){
        if (students.score[i] >= threshold){
            result.push(students.name[i]);
        }
    }
    return result;
};
console.log(getTopStudents(students = {"name": ["A", "B", "C"], "score" : [10,5,4]}, 5));

//4
function calculateInterest (principal, rate, years){
    return principal + principal*rate*years/100;
};
console.log(calculateInterest(100,2,5));