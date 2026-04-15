var x = 'let';
var x = 5;
let y = 'let';
// let y = 5; gives you an error because you cannot redeclare a variable declared with let
const z = 'const';
// z = 5; gives you an error because you cannot reassign a variable declared with const
console.log(null==undefined); // true
console.log(null===undefined); // false
console.log(0==false); // true performs type coercion
console.log(0===false); // false does not perform type coercion
console.log(''==false); // true
console.log(''===false); // false   
