
// 1 - while condiitonal statement
// while statement - is used when we don't now how many iterations are to be performed before
// while statement - first condition is checked - if satisfied then code starts executing.
/*  let i:number = 1;

while (i>0){

    console.log("My name is Mahesh Kumar Vankadari");
    i++;
}


// 2- do while statement (special case)

// do-while - where first code is executed and then later checks for the condition

do{
    console.log ("my name is VMK");
    i++;
}
    while (i>0);
 */
// 3- for - of loop (special case) - iterate over each and every value of the predefined list (array, map, set)

let fruits:(string | number) [] = ['Apple','Banana','Grapes','guava',123,456,678,890];

// traditional --> for loop
/* 
for (let i:number=0;i<fruits.length;i++){

    console.log("fruits: " + fruits[i]);
    
}
 */

// for of loop - prints each and every value of the array - it doesn't require any conditions

for(let fname of fruits){

    console.log(fname);
}

// for in loop - which prints all the keys in the pre-defined object
/* 
interface empinfo {
    empname: string,
    empid: number,
    dept: string,
    address: {
        city: string;
        state: string,
        zipcode: number,
        country: string,
    }
}
 */

let empdetails = {
    empname: 'VMK',
    empid: 1234,
    dept: 'IT',
    address: {
        city: 'BNG',
        state: 'Karnataka',
        zipcode: 560066,
        country: 'INDIA'
    }
}

/* 
// for in loop syntax -  if we want to print or pull the keys in the object - then will use for in loop.

for (key in predefined objects){
    //statements
}

 */

// example - for in loop

for (let key in empdetails){
    console.log(key);

}