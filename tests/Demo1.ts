
//TS'de Data Types Variables
let message1: string = "Hello";
message1 = "bye"; //message1 = 2; yazarsak hata verir.

console.log(message1);

let age1: number = 20;
console.log(age1);

let isActive: boolean = false;

let numbers1: number[] = [1, 2, 3]
console.log(numbers1);

let data: any = "this could be anything" //veri tipinden emin değilsek any keywordü kullanabiliriz.
//any keywordu kullandığımızda js gibi çalışır dinamik olur ve run time da belirlenir tip.

data = 42; //any tipi olduğu için hata vermedi 
console.log(data);

//TS'de Functions

function add1(a: number, b: number): number {
    return a + b;
}

add1(3, 4);

//TS'de Object definition
let user1:{name:string,age:number} = { name: "Bob", age: 34 };
user1.location="Istanbul" //ts'de tanımlı özellikler dışına çıkılamaz
//sadece name ve age olduğu için location kabul etmez.Ama js de eder.
