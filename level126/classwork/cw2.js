// 2)შექმენით HTML გვერდი, რომელზეც იქნება:
// - h1 — „ჩემი მაღაზია“
// - h2 — „პროდუქტების სია“
// - სამი p თეგი, რომლებშიც ეწერება სხვადასხვა პროდუქტის ინფორმაცია.
// - ერთი div, რომელშიც იქნება დამატებითი ინფორმაცია პროდუქტზე.
// JavaScript-ში შეასრულეთ:
// 1. innerText-ის გამოყენებით გამოიტანეთ პირველი p თეგის ტექსტი კონსოლში.
// 2. textContent-ის გამოყენებით გამოიტანეთ მეორე p თეგის სრული ტექსტური შიგთავსი.
// 3. innerHTML-ის გამოყენებით გამოიტანეთ div-ის HTML შიგთავსი კონსოლში.

let first = document.querySelector(".product1")
let second = document.querySelector(".product2")
let info = document.querySelector(".info")

console.log(first.innerText)
console.log(second.textContent)
console.log(info.innerHTML)