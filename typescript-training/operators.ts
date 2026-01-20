// Operators
// 1 - Arithmetic Operators
// 2 - Assignment Operators
// 3 - Comparision Operators
// 4 - Logical Operators 
// 5 - Ternary Operator


// 1 - Arithmetic Operators -->>  +   -  *   /   % (reminder)  ++ (pre & post increment)    -- (pre & post decrement)
/* let x:number = 10;
let y:number = 20;
console.log(x++); 
console.log(x);
console.log(++x);

console.log(--x);

console.log(x--);
console.log(x);

console.log (x+y);
console.log(x-y);
console.log(x/y);
console.log(x*y);
console.log(x%y); */


// 2 - Assignment Operators  -->>  +=   /    -=     /    *=      /      %= (% is nothing but reminder)

/* 
let a = 300;

console.log(a+=10);     // 310

console.log(a-=60);     // 250

console.log(a*=10);     //2500

console.log(a/=2500);   // 1 */

// 3 - Comparision Operators  -->> used to compare the values -->>  == (loose equality), === (strict equality also check the datatype)  , != , > , < , >= , <= 


let c:number =  10;
let d:any = '10'; //type : string and value is 10
let e:number = 30

/* console.log(c == d);
console.log (c===d);
console.log(d===10);
console.log(c!=d);
console.log(c!==d);
console.log(c>d);
console.log(c<e); 
console.log(c>=d);
console.log(typeof d);
console.log(d);
console.log(c<=d);  */



//4 - Logical Operators -->> special characters used to build logics  -->>  && (logical and - all conditions must be true)
//  || (logical or -- any one condition should be true) / ! (logical Not - opposite to original or actual value) 

let i =30;
let j =40;

console.log(i>j &&  j>1);

console.log(i>j ||  j>1);


// 5 - Ternary Operator -->> (?)

let age:number = 16;

let canVote:string = (age>18) ? "Yes dude, you are eligible to vote :)" : "Sorry bro u are not eligible to vote :("
console.log(canVote);