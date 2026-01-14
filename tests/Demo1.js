//TS'de Data Types Variables
var message1 = "Hello";
message1 = "bye"; //message1 = 2; yazarsak hata verir.
console.log(message1);
var age1 = 20;
console.log(age1);
var isActive = false;
var numbers1 = [1, 2, 3];
console.log(numbers1);
var data = "this could be anything"; //veri tipinden emin değilsek any keywordü kullanabiliriz.
//any keywordu kullandığımızda js gibi çalışır dinamik olur ve run time da belirlenir tip.
data = 42; //any tipi olduğu için hata vermedi 
console.log(data);
//TS'de Functions
function add1(a, b) {
    return a + b;
}
add1(3, 4);
//TS'de Object definition
var user1 = { name: "Bob", age: 34 };
user1.location = "Istanbul"; //ts'de tanımlı özellikler dışına çıkılamaz
//sadece name ve age olduğu için location kabul etmez.Ama js de eder.
