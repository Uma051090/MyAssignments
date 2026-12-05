//Palindrome Of a Number
//I used chatgpt for the code but its understandable 

let num = 12321;
let original =num;
let reverse = 0;

for (let i =num; i>0;){
    let rem = i %10;
    reverse = reverse *10 + rem;
    i = (i-rem)/10
}
if (original===reverse){
    console.log("This is a palindrome")
}
else{
    console.log("This is not palindrome")   
}
