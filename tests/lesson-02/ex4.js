const your_Height = 160;
let max_Weight = your_Height%100;
let standard_Weight = max_Weight * 9 / 10;
let min_Weight = max_Weight * 8 / 10;

if (your_Height <= 100) {
    console.log ("Invalid input");
}
else {
    console.log (standard_Weight, max_Weight, min_Weight);
}
