// 6)HTML-ში შექმენით:
// - ერთი h1 — „University Students“.
// - 8 სტუდენტის div კლასით student.
// - თითოეულ სტუდენტს ჰქონდეს:
//   - h2 — სახელი და გვარი.
//   - p — ასაკი.
//   - p — ქულა.
//   - p — ფაკულტეტი.
// - ერთი div კლასით statistics, რომელშიც იქნება რამდენიმე HTML თეგი.
// JavaScript-ში შეასრულეთ:
// 1. querySelectorAll()-ით წამოიღეთ ყველა სტუდენტი.
// 2. forEach()-ით გამოიტანეთ თითოეული სტუდენტის სახელი და ინდექსი.
// 3. map()-ით შექმენით სტუდენტების სახელების ახალი მასივი.
// 4. filter()-ით მიიღეთ მხოლოდ ის სტუდენტები, რომელთა ქულაც 80-ზე მეტია.
// 5. find()-ით იპოვეთ სტუდენტი, რომლის ქულაც 95-ია.
// 6. findIndex()-ით იპოვეთ სტუდენტი, რომლის ასაკიც 20-ია.
// 7. some()-ით შეამოწმეთ, არის თუ არა სტუდენტი, რომელსაც 100 ქულა აქვს.
// 8. every()-ით შეამოწმეთ, ყველა სტუდენტის ქულა მეტია თუ არა 50-ზე.
// 9. if/else-ის გამოყენებით თითოეულ სტუდენტს მიანიჭეთ შეფასება:
//    - 90-ზე მეტი — Excellent.
//    - 70-ზე მეტი — Good.
//    - სხვა შემთხვევაში — Needs Improvement.
// 10. statistics ელემენტიდან გამოიტანეთ innerText, textContent და innerHTML.

let students = document.querySelectorAll(".student")

students.forEach(function(student, index) {
    console.log(index + 1, student.querySelector("h2").innerText)
})

let names = Array.from(students).map(function(student) {
    return student.querySelector("h2").innerText
})

console.log(names)

let goodStudents = Array.from(students).filter(function(student) {
    return Number(student.querySelector(".score").innerText) > 80
})

console.log(goodStudents)

let excellentStudent = Array.from(students).find(function(student) {
    return Number(student.querySelector(".score").innerText) === 95
})

console.log(excellentStudent)

let studentIndex = Array.from(students).findIndex(function(student) {
    return Number(student.querySelector(".age").innerText) === 20
})

console.log(studentIndex)

let has100 = Array.from(students).some(function(student) {
    return Number(student.querySelector(".score").innerText) === 100
})

console.log(has100)

let allAbove50 = Array.from(students).every(function(student) {
    return Number(student.querySelector(".score").innerText) > 50
})

console.log(allAbove50)

students.forEach(function(student) {
    let score = Number(student.querySelector(".score").innerText)

    if(score > 90) {
        console.log("Excellent")
    } else if(score > 70) {
        console.log("Good")
    } else {
        console.log("Needs Improvement")
    }
})

let statistics = document.querySelector(".statistics")

console.log(statistics.innerText)
console.log(statistics.textContent)
console.log(statistics.innerHTML)