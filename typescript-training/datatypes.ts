//------------------------PRIMITIVE DATA TYPES ---------------//            

// Number / string / boolean / 


//1- Number

let a: number = 10;
console.log("value of a: ", a);

// 2-string

let name: string = 'VMK'
console.log("my name is :", name);

//3 - Boolean

let isGraduated: boolean = true;

console.log("Are you graduated:", isGraduated);


//4 -union of data types - where 1 variable can store multiple data types

let empAddress: (string | number | boolean)
// empAddress = 'BNG';
empAddress = 5062;
// empAddress = 'true';

console.log("Employee is from city: ", empAddress);
console.log("Employee ID# is: ", empAddress);
console.log("isEmployeeshifted to city: ", empAddress);


//5 - undefined -

let empsalary: undefined;
// empsalary = 60000;
console.log('My salary is:', empsalary);

// 6- null

let empRole: (null | string)
empRole = "null";
empRole = 'QA';
empRole = 'developer'
console.log("empRole is :", empRole);


//------------------------NON - PRIMITIVE DATA TYPES ---------------//

// 1 - array

let fruits: string[] = ['Apple', 'Guava', 'Pineapple', 'Grapes']

let prices: number[] = [245, 60, 70, 80]

console.log(fruits);

// 2 - fruits amd its prices in arrays - no restriction on the order of the values 

let fruitDetails: (string | number | boolean)[] = ['Grapes', 245, 'Apple', 30, "Banana", 80, "Guava", 40, "pineapple"]

let names: (string | number | boolean)[] = [123, 'wer', 456, 'sdf']

console.log("today fruitprices are:", fruitDetails)

//  2 -Objects : key & value pair

// syntax of object in typescript - where we need to predefine the datatype for 

interface empDetails {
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

let empinfo:empDetails = {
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
// console.log(empdetails);

console.log(empinfo.address.zipcode);

// 3 - Tuple - similar like arrays but the order of the values should be in same order as mentioned

let fruits2: [string, number, string] = ['Apple', 145, 'Guava'];

console.log("List of fruits and their prices: ", fruits2);

// 4 - function

function launchTheApplication(browserName: string, url: string): void {

    console.log("Launch the browser in: " + browserName);
    console.log("open browser: " + url);
    console.log("browser launched successfully");
}

launchTheApplication('Chrome', 'https://www.google.com')

function sumOfNumbers(num1: number, num2: number): number {

    let num3: number = num1 + num2;
    return num3;

}

console.log('Total:', sumOfNumbers(10, 20))


function sumOfStrings(a: string, b: string): string {
    let c: string = a + b;
    return c;
}

console.log("Full Name:", sumOfStrings('Mahesh Kumar', ' Vankadari'));

// 5 - Map - represents collection of key:value pairs where keys can be of any data type
let employeeMap: Map<string, string> = new Map()

employeeMap.set("empName", "VMK");
employeeMap.set("empCity", "BNG");


console.log("EmpMap", employeeMap);


//  6 - Set - represents collection of unique values of any data type

let uniqueValues: Set<number> = new Set();

uniqueValues.add(10);
uniqueValues.add(20);



