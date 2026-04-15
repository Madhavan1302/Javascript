var a = 5;
var b = '55';
console.log(a + b); // it will concatenate the number and the string, resulting in '555'
console.log(b-a); // it will convert the string to a number and perform subtraction, resulting in 50
console.log(a*b); // it will convert the string to a number and perform multiplication, resulting in 275
console.log(b/a); // it will convert the string to a number and perform division, resulting in 11
b = Number(b); // converting the string '55' to the number 55
console.log(a + b); // now it will perform addition, resulting in 60
a = String(a); // converting the number 5 to the string '5'
console.log(a + b); // it will concatenate the string '5' and the number 55, resulting in '555'
var c = true;
console.log(a + c); // it will convert the boolean true to the string 'true' and concatenate, resulting in '5true'
console.log(b + c); // it will convert the boolean true to the number 1 and perform addition, resulting in 56
c = Number(c); // converting the boolean true to the number 1
console.log(a + c);
c = String(c); // converting the number 1 to the string '1'
console.log(a + c); // it will concatenate the string '5' and the string '1', resulting in '51'
