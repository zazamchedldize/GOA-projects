// 5)შექმენით HTML გვერდი „სპორტული კლუბის“ შესახებ.

// გვერდზე უნდა იყოს:
// - 1 მთავარი h1.
// - 4 სხვადასხვა სპორტის h2.
// - 8 სპორტსმენის p თეგი კლასით athlete.
// - 4 div კლასით team.
// - თითოეულ team-ში უნდა იყოს h3, p, b და i თეგები.
// JavaScript-ში:
// 1. ყველა სპორტსმენი წამოიღეთ querySelectorAll()-ით.
// 2. for ციკლით გამოიტანეთ ყველა სპორტსმენის ტექსტი და ინდექსი.
// 3. ყველა გუნდი წამოიღეთ getElementsByClassName()-ით.
// 4. for ციკლით გამოიტანეთ თითოეული გუნდის innerHTML.
// 5. ყველა h2 წამოიღეთ getElementsByTagName()-ით.
// 6. გამოიტანეთ რამდენი h2 ელემენტია და თითოეულის ტექსტი.
// 7. querySelector()-ით წამოიღეთ პირველი გუნდი და გამოიტანეთ მისი innerText, textContent და innerHTML.
// 8. გამოიყენეთ Array.from() <--მოიძიეთ /////  და მიღებულ მასივზე map()-ით შექმენით სპორტსმენების სახელების ახალი მასივი.

let athletics = document.querySelectorAll(".athlete")

for(let i = 0; i < athletics.length; i++) {
    console.log(i + 1, athletics[i].innerText)
}

let teams = document.getElementsByClassName("team")

for(let i = 0; i < teams.length; i++) {
    console.log(teams[i].innerHTML)
}

let h2 = document.getElementsByTagName("h2")

console.log(h2.length)

for(let i = 0; i < h2.length; i++) {
    console.log(h2[i].innerText)
}

let team = document.querySelector(".team")

console.log(team.innerText)
console.log(team.textContent)
console.log(team.innerHTML)

let athletesArray = Array.from(athletics)

let athleteNames = athletesArray.map(function(athlete) {
    return athlete.innerText
})

console.log(athleteNames)