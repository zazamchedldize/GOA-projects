// 1)HTML-ში შექმენით შემდეგი ელემენტები:
// - ერთი h1 სათაურით „მოსწავლეების სია“.
// - 5 p თეგი, რომლებსაც ექნებათ საერთო კლასი student.
// - 3 h2 თეგი, რომლებსაც ექნებათ კლასი grade.
// - ერთი div კლასით info, რომელშიც იქნება რამდენიმე HTML თეგი (b, i, p).
// JavaScript-ში შეასრულეთ:
// 1. წამოიღეთ ყველა მოსწავლის p თეგი getElementsByClassName()-ით.
// 2. for ციკლით გამოიტანეთ თითოეული მოსწავლის ტექსტი კონსოლში.
// 3. თითოეულ მოსწავლეს მიუწერეთ მისი რიგითი ნომერი (ინდექსის გამოყენებით).
// 4. querySelectorAll()-ით წამოიღეთ ყველა h2 თეგი და for ციკლით გამოიტანეთ მათი ტექსტები.
// 5. info კლასის მქონე ელემენტიდან გამოიტანეთ:
//    - innerText
//    - textContent
//    - innerHTML

let p = document.getElementsByClassName("student")

for(let i = 0; i < p.length; i++) {
    console.log(i + 1, p[i].innerText)
}

let h2 = document.querySelectorAll("h2")
for(let i = 0; i < h2.length; i++) {
    console.log(h2[i].innerText)
}

let info = document.getElementsByClassName("info")

console.log(info[0].innerText)
console.log(info[0].textContent)
console.log(info[0].innerHTML)