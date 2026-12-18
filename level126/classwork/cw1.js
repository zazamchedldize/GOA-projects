// 1)
// 1. ერთი h1 სათაური სკოლის სახელით.
// 2. სამი h2 სათაური სხვადასხვა საგნის სახელებით.
// 3. სამი p პარაგრაფი მოსწავლეების სახელებით, რომლებსაც ექნებათ კლასი student.
// 4. ორი div ელემენტი, რომლებსაც ექნებათ კლასი teacher.
// 5. ერთი ელემენტი ID-ით director.

// JavaScript-ში გამოიყენეთ ოთხივე მეთოდი:
// - getElementsByTagName() — წამოიღეთ ყველა h2 სათაური.
// - getElementsByClassName() — წამოიღეთ ყველა student კლასის მქონე ელემენტი.
// - querySelector() — წამოიღეთ director ID-ის მქონე ელემენტი.
// - querySelectorAll() — წამოიღეთ ყველა teacher კლასის მქონე ელემენტი.

// ყველა ელემენტი დაბეჭდეთ კონსოლში.

let tagNames = document.getElementsByTagName("h2")
let classNames = document.getElementsByClassName("student")
let querySelector = document.querySelector("#director")
let querySelectorAll = document.querySelectorAll(".teacher")

console.log(tagNames)
console.log(classNames)
console.log(querySelector)
console.log(querySelectorAll)