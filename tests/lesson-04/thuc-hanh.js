//1
function isValidEmail (email){
    let validEmailArr = [];

    for (const i of email){
        if (!i.includes ("@") ){
            continue;
        }
        else{
            validEmailArr.push(i);
        }
    }
    return validEmailArr;
};
const email = [ "test@gmail.com",
 "hello.com",
 "admin@yahoo.com",
 "abc123"
];
console.log("List valid email is: ",isValidEmail(email));

//2
function findFirstAdmin (users){
    for (const i of users){
        if(i.includes("admin")){
            console.log("First admin is",i);
            break;
        }
    }
};
const users1 = ["guest", "editor", "admin", "admin2"];
findFirstAdmin(users1);

//3
function totalValidOrders (orders){
    let total = null;
    for (const i of orders){
        if (i<=0){
            continue;
        }
        else{
            total +=i;
        }
    }
    return total;
}
const orders = [200, -50, 300, 0, 150];
console.log ("Total of valid orders is: ",totalValidOrders(orders));

//4
function displayUserStatus (users){
    for (const i of users){
        let status = (i.active) ? "Active" : "Inactive";
        console.log (`Status of user ${i.name} is ${status}`);
    }
};
const users2 = [
 { name: "Anna", active: true },
 { name: "Tom", active: false },
 { name: "John", active: true }
];
displayUserStatus(users2);

//5
function isPrime (number){
    if (number<2){
        return false;
    }
    return (number%2==0) ? false:true;
};
console.log('Is Prime: ',isPrime(3));

//6
function mostExpensiveProduct (prices){
    let max = prices[0];
    for (const i of prices){
        max = (i>max) ? i : max;
    }
    return max;
};
const prices = [120, 90, 300, 250, 150];
console.log("The most expensive product is: ",mostExpensiveProduct(prices));

//7
function isFreeShipping (orders){
    for (const i of orders) {
        const result = (i>=100) ? "Free Shipping" : "Paid Shipping";
        console.log (`Order = ${i} is ${result}`);
    }
}
const orders1 = [50, 120, 80, 200];
isFreeShipping(orders1);

//8
function countOnlineUsers (users){
    let count = 0;

    for (const i of users){
        count += (i.online) ? 1 : 0; 
    }
    return count;
}
const users3 = [
 { name: "A", online: true },
 { name: "B", online: false },
 { name: "C", online: true },
 { name: "D", online: true }
];
console.log ('Number of online users: ',countOnlineUsers(users3));

//9
function formatUserName (name){
    return name.map(i=> i.trim().toLowerCase());
}
name = ["Tom Brad ", " Jenny Kim ", "Micky Mouse"];
console.log(formatUserName(name));

//10
function filterProductStorage (products){
    for (const i of products){
        if(i.stock > 0){
            console.log (i);
        }
        else {
            continue;
        }
    }
};
const products = [
 { name: "Laptop", stock: 5 },
 { name: "Mouse", stock: 0 },
 { name: "Keyboard", stock: 10 }
];
filterProductStorage(products);