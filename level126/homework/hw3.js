// 3)HTML-ში შექმენით:
// - ერთი h1 — „ფილმების კატალოგი“.
// - 7 ფილმის ბარათი კლასით movie.
// - თითოეულ ბარათში:
//   - h2 — ფილმის სახელი.
//   - p — გამოშვების წელი.
//   - p — ჟანრი.
//   - p — რეიტინგი.
// - ერთი დამატებითი div კლასით description, რომელშიც გამოიყენებთ b, i და u თეგებს.
// JavaScript-ში შეასრულეთ:
// 1. წამოიღეთ ყველა ფილმი querySelectorAll()-ით.
// 2. for ციკლით გამოიტანეთ თითოეული ფილმის სახელი და მისი ინდექსი.
// 3. getElementsByTagName()-ით წამოიღეთ ყველა h2 და გამოიტანეთ მათი რაოდენობა და ტექსტები.
// 4. getElementsByClassName()-ით წამოიღეთ ყველა movie და გამოიტანეთ თითოეული ბარათის სრული HTML კოდი.
// 5. description ელემენტზე გამოიტანეთ innerText, textContent და innerHTML.


let movies = document.querySelectorAll(".movie")

for(let i = 0; i < movies.length; i++) {
    console.log(i + 1, movies[i].querySelector("h2").innerText)
}

let h2 = document.getElementsByTagName("h2")

for(let i = 0; i < h2.length; i++) {
    console.log(h2[i].innerText, h2.length)
}

let movie = document.getElementsByClassName("movie")
for(let i = 0; i < movie.length; i++) {
    console.log(movie[i].innerHTML)
}

let description = document.querySelectorAll(".description")
for(let i = 0; i < description.length; i++) {
    console.log(description[i].innerText, description[i].innerHTML, description[i].textContent)
}