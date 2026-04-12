//1
let count = 0;
for (let i=1; i<=100; i++){
    count+=i;
};
console.log(count);

//2
for(let i=2; i<=9; i++){
    console.log ("Bang cuu chuong", i);
    for (let j=1; j<=10; j++){
        console.log (i, "*", j, "=", i*j, " ");
    };
};

//3
let oddArray = [];
for (let i=1; i<=99; i++){
    if (i%2!=0){
        oddArray.push(i);
    };
};
console.log(oddArray);

//4
for (let i=1; i<=10; i++){
    console.log("user", i, "@example.com");
};

//5
let sum = 0;
let revenue = {
    month : [1,2,3,4,5,6,7,8,9,10,11,12],
    total : [50,100,70,40,55,36,87,88,69,200,91,120]
};
for(let i=0; i<revenue.month.length; i++){
    sum += revenue.total[i];
};
console.log(sum);