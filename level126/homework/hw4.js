// 4)HTML-ში შექმენით:
// - h1 — „ჩემი ბიბლიოთეკა“.
// - 8 წიგნის ბარათი კლასით book.
// - თითოეულ წიგნს ჰქონდეს:
//   - h2 — წიგნის სახელი.
//   - p — ავტორი.
//   - p — გვერდების რაოდენობა.
// - დამატებით შექმენით 2 div:
//   - library-info
//   - library-rules
// JavaScript-ში შეასრულეთ:
// 1. getElementsByClassName()-ით წამოიღეთ ყველა წიგნი.
// 2. for ციკლით გამოიტანეთ თითოეული წიგნის ინდექსი და innerText.
// 3. querySelectorAll()-ით წამოიღეთ ყველა წიგნის h2.
// 4. for ციკლით გამოიტანეთ თითოეული წიგნის სათაური.
// 5. getElementsByTagName()-ით წამოიღეთ ყველა p თეგი და გამოიტანეთ მათი ინდექსები და ტექსტები.
// 6. library-info ელემენტზე გამოიყენეთ innerHTML.
// 7. library-rules ელემენტზე გამოიყენეთ innerText და textContent და შეადარეთ შედეგები

let books = document.getElementsByClassName("book")
for(let i = 0; i < books.length; i++) {
    console.log(i + 1, books[i].innerText)
}

let h2 = document.querySelectorAll("h2")
for(let i = 0; i < h2.length; i++) {
    console.log(h2[i].innerText)
}

let p = document.getElementsByTagName("p")
for(let i = 0; i < p.length; i++) {
    console.log(i + 1, p[i].innerText)
}

let info = document.getElementsByClassName("library-info")
console.log(info[0].innerHTML)

let rules = document.getElementsByClassName("library-rules")
console.log(rules[0].innerText)
console.log(rules[0].textContent)