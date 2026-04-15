console.log(5+3);
console.log(5-3);
console.log(5*3);
console.log(5/3);
console.log(5%3);
console.log(5**3);
var a = 5;
a += 3;
console.log(a);
a -= 3; 
console.log(a);
a *= 3; 
console.log(a);
a /= 3;
console.log(a);
a %= 3;
console.log(a);
a **= 3;
console.log(a);
console.log(5 > 3);
console.log(5 < 3);
console.log(5 >= 3);    
console.log(5 <= 3);
console.log(5 == 3);
console.log(5 != 3);
console.log(5 === 3);
console.log(5 !== 3);
console.log(5 > 3 && 5 < 10);
console.log(5 > 3 || 5 < 2);
console.log(!(5 > 3));
var obj1 = { name: "Alice", age: 30 };
var obj2 = { name: "Alice", age: 30 };
console.log(obj1 == obj2);// false, because they are different objects in memory
console.log(obj1 === obj2);// false, for the same reason as above
var obj3 = obj1;    
console.log(obj1 == obj3); // true, because they reference the same object in memory
console.log(obj1 === obj3); // true, for the same reason as above
console.log(obj1.name? "Name exists" : "Name does not exist");
var obj = { name: "Alice", age: 30 ,address: { city: "New York", zip: "10001" }};
console.log(obj?.address?.city); // Output: "New York" chain of optional chaining
console.log(obj?.contact?.email); // Output: undefined, no error thrown