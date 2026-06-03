
let user=+prompt('Enter a number');

if(user>0){
    alert('Your number is positive!');
}else {
    alert ('Number is negative!')
}


let user1=+prompt('Enter a number');

if(user1%2==0){
  alert('Your Number is even')
}else{
    alert("Your number is odd")
}


let user2=+prompt('Enter your age');

if(user2>=18){
    alert('You are eligible');
}else{
    alert('You are not eligible')
}


let user3=+prompt('Enter your papers obt number');

if(user3>=40){
    alert('Passed');
}else{
    alert('Failed')
}


let user=+prompt('Enter a number');

if(user%5==0){
    alert(`${user/5}`)
}else{
    alert("Try it again")
}

let user=+prompt('Enter a number');

if(user%3==0){
    alert(`${user/3}`)
}else{
    alert("Try it again")
}

let user1=prompt('Enter a password');
let user2=prompt('Enter a confirmed password');

if(user1.length < 8 ||user2.length < 8){
    alert('Please enter a password must be 8 char')
}else if (user1 !== user2){
    alert('Password does not match');
}else{
    alert("Password set succesfully")
}

let user= +prompt('Enter a number');

if(user>100){
    alert('These number is greater then 100')
}else{
    alert('These is less then 100 or 100')
}

let age=+prompt('Enter your age');

if(age<13){
    alert('you are a child');
}else if(age<=19){
    alert('Your are in teen')
}else if(age<=40){
    alert('You are adult');
}else{
    alert('Your are older')
}

let user=prompt('Enter a alphabatical letter we can clarify these is vowel or consonant ');

if(user=="a" || user=="e" || user=="i" || user=="o" || user=="u"){
    alert('These is vowel');
}else{
    alert('These is consonant')
}

let user=+prompt('Enter a Year');

if(user%4 === 0){
    alert('These year is leap year');
}else{
    alert ("These is yaer is not a leap year")
}

let user=+prompt('Enter a number');
let user2=+prompt('Enter a second number');

if(user!==user2){
    alert('Numbers are not equal');
}else{
    alert('These is equal');
}

let user=+prompt('Enter a number');
let user2=+prompt('Enter a second number');

if(user>user2){
    alert('1st number is greater then 2nd number');
}else if(user2>user){
    alert('Second number is greater then 1st number')
}

else{
    alert('These is equal');
}

let user=+prompt('Enter a number');
let user2=+prompt('Enter a second number');
let user3=+prompt('Enter a Third number');

if(user>user2 && user>user3){
    alert('1st number is greater then 2nd and 3rd number');
}else if(user2>user && user2>user3){
    alert('Second number is greater then 1st and 3rd number')
}else if(user3>user && user3>user2){
    alert('3rd number is greater then 1st and 2nd number')
}
else{
    alert('These is equal');
}

let user=+prompt('Enter a weather');

if(user>35){
    alert('Today is hot');
}else if(user>15 && user<35){
    alert('Today is normal');
}else{
    alert("Today is cold")
}

let user=+prompt('Enter your age');

if(isNaN(user)){
    alert('Plaese enter a valid age');
}else{
    alert(`Your age is ${user}`)
}

let user=+prompt('Enter a number');

if(user % 2 === 0){
    alert('These number is divisible by 2')
}else if (user%3 === 0){
    alert('These number isdivisible by 3')
}

else{
    alert('This is not divisible by 2 and 3')
}

let user=prompt("Enter a user name");
let user1=prompt('Enter name to login');

if(user!=user1){
    alert('Try again');
}else{
    alert(`Welcome ${user}`);
}

let agec=+prompt('Enter your age');

if(agec>=21){
    alert('Your are eligible in club');
}else{
    alert('Your are not eligible')
}

let use=+prompt('Enter a number');

if(use%10 === 0){
    alert(`These number ${use} is multiple of 10`);
}else{
    alert('These is not a multiple of 10')
}


let user=+prompt('Enter a Number of your subject');

if(user>80){
    alert('Your result is A grade');
}else if(user>60 && user<=79){
    alert('Your result is B grade')
}else if(user<=60 && user>=45){
    alert('Your result is c grade')
}else{
    alert('Your are failed')
}

let user=+prompt('Enter a number we can check your number is positive negative or 0');

if(user>0){
    alert('Your number is positive');
}else if(user===0){
    alert('Your number is also zero')
}else if(isNaN(user)){
    alert('Please enter a valid number');
}
else{
    alert ('Your number is negative')
}

let tarffice=prompt('Enter a traffice light ');
let traf1="red";
let traf2="Yellow";
let traf3="Green";

if(tarffice.toLowerCase() !== null && !isNaN(tarffice)){
    alert('Please enter a tarffice light not a number');
}else if(tarffice.toLowerCase() === traf1.toLowerCase()){
    alert('Please stop ');
}else if (tarffice.toLowerCase() === traf2.toLowerCase()){
    alert('Ready to go outside');
}else if(tarffice.toLowerCase() === traf3.toLowerCase()){
       alert('Go from outside!!!!!')
}else{
    alert('Not valid traffice light')
}

let user=prompt('Enter your custome male ,female,other');
let custom1="male";
let custom2="Female";
let custome3="other";

if(user.toLowerCase() == custom1.toLowerCase() || user.toLowerCase() == custom2.toLowerCase() || user.toLowerCase() == custome3.toLowerCase() ){
    alert(`You are ${user}`);
}else{
    alert('Enter valid custom')
}


let numb=prompt('Enter a Number');

if(numb.length === 1 || numb.length === 2 ){
    alert('Your enter 2 digit letter');
}else{
    alert('I can check only 1 or 2 digit number not another')
}

let pass=prompt('Enter pass word');

if(pass.length > 8){
    alert('Password set succesfully ');
}else{
    alert('Enter password must be 9 digits or more')
}

let user=prompt('Enter you are married or unmarried').toLowerCase();

if(user == "married" || user == "unmarried"){
    alert(`You are ${user}`)
}else{
    alert('You are a child');
}


let days=prompt('Enter days weekend or weekday').toLowerCase();

if(days === "monday" || days === "tuesday" || days==="wednesday" || days=== "thursday" || days=== "friday"){
    alert(`${days} is weekday`);
}else{
    alert(`${days} are weekend`)
}


let month=prompt('Enter month').toLowerCase();

if(month === "january" || month === "february" ){
    alert(`This month is ${month} `);
}else{
    alert(`This month is another month`)
}


let user=+prompt('Enter you balance');

if(user<50){
    alert('Your number is less then 50')
}else{
    alert('Your number greater then 50')
}

let user=+prompt('Enter your number');

if(user%7===0){
    alert(`Your number is divisible by 7 is ${user}`);
}else{
    alert('Your number is not divisible by 7')
}

let otps=+prompt('Enter your otp');
let cotp=+prompt('Enter your confirm otp');

if(otps !== cotp){
    alert('Please enter your correct otp');
}else{
    alert('Correct')
}

let usern=+prompt("Enter your number");

if(usern>1 && usern<100){
    alert('This is whole number');
}else{
    alert('This 1 or 100 number')
}

let char=prompt('Enter letter in lowercase or uppercase');

if(char===char.toLowerCase()){
   alert('This letters is in lowercase');
}else{
    alert('This is in upper case')
}

let balance=+prompt('Enter your bank balance');
let ship=5000;

if(balance>=ship){
    alert('Your bank balance is enough to shopping');
}else{
    alert(`You are not eligible to shopping because your cart balance is ${balance} and can you shoping now so enter in your bank balance above 5000 or more`)
}

let stock=5;
let prp=+prompt('Enter stock how many items can you order ');


if(prp>stock){
    alert('Sorry This is not in stock');
}else{
    alert('add in cart')
}