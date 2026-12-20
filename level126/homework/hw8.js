// 8)
// 8)HTML-ში შექმენით:
// - მთავარი h1 — „Animal Shelter“.
// - 10 ცხოველის ბარათი კლასით animal.
// - თითოეულ ბარათში:
//   - h2 — ცხოველის სახელი.
//   - p — ასაკი.
//   - p — სახეობა.
//   - p — ფასი.
//   - p — აყვანის სტატუსი.
// - ერთი div კლასით shelter-info.
// JavaScript-ში შეასრულეთ:
// 1. querySelectorAll()-ით წამოიღეთ ყველა ცხოველი.
// 2. forEach()-ით გამოიტანეთ თითოეული ცხოველის ინფორმაცია და ინდექსი.
// 3. map()-ით შექმენით ცხოველების სახელების მასივი.
// 4. filter()-ით მიიღეთ მხოლოდ ძაღლები.
// 5. find()-ით იპოვეთ ცხოველი სახელად Max.
// 6. findIndex()-ით იპოვეთ პირველი კატა.
// 7. some()-ით შეამოწმეთ, არის თუ არა 5 წელზე უფროსი ცხოველი.
// 8. every()-ით შეამოწმეთ, ყველა ცხოველის ფასი 0-ზე მეტია თუ არა.
// 9. reduce()-ით გამოთვალეთ ყველა ცხოველის ფასების ჯამი.
// 10. if/else-ით განსაზღვრეთ თითოეული ცხოველის ასაკობრივი კატეგორია:
//     - 1 წლამდე — Baby.
//     - 1-დან 5 წლამდე — Young.
//     - 5 წელზე მეტი — Adult.
// 11. Ternary Operator-ით განსაზღვრეთ აყვანილია თუ არა ცხოველი.
// 12. innerHTML-ის გამოყენებით shelter-info-ში ჩასვით თავშესაფრის სტატისტიკა:
//     - ცხოველების საერთო რაოდენობა.
//     - ძაღლების რაოდენობა.
//     - კატების რაოდენობა.
//     - ფასების ჯამი.
// 13. innerText-ით გამოიტანეთ თავშესაფრის მთავარი სათაური.
// 14. textContent-ით გამოიტანეთ shelter-info ელემენტის სრული ტექსტი.


let animals = document.querySelectorAll(".animal")

animals.forEach(function(animal, index) {
    console.log(index + 1, animal.innerText)
})

let names = Array.from(animals).map(function(animal) {
    return animal.querySelector("h2").innerText
})

console.log(names)

let dogs = Array.from(animals).filter(function(animal) {
    return animal.querySelector(".species").innerText === "Dog"
})

console.log(dogs)

let max = Array.from(animals).find(function(animal) {
    return animal.querySelector("h2").innerText === "Max"
})

console.log(max)

let firstCat = Array.from(animals).findIndex(function(animal) {
    return animal.querySelector(".species").innerText === "Cat"
})

console.log(firstCat)

let olderAnimal = Array.from(animals).some(function(animal) {
    return Number(animal.querySelector(".age").innerText) > 5
})

console.log(olderAnimal)

let allPrices = Array.from(animals).every(function(animal) {
    return Number(animal.querySelector(".price").innerText) > 0
})

console.log(allPrices)

let totalPrice = Array.from(animals).reduce(function(sum, animal) {
    return sum + Number(animal.querySelector(".price").innerText)
}, 0)

console.log(totalPrice)

animals.forEach(function(animal) {
    let age = Number(animal.querySelector(".age").innerText)

    if(age < 1) {
        console.log("Baby")
    } else if(age <= 5) {
        console.log("Young")
    } else {
        console.log("Adult")
    }

    let status = animal.querySelector(".status").innerText === "Adopted" ? "Adopted" : "Not Adopted"

    console.log(status)
})

let dogsCount = dogs.length

let cats = Array.from(animals).filter(function(animal) {
    return animal.querySelector(".species").innerText === "Cat"
})

let shelterInfo = document.querySelector(".shelter-info")

shelterInfo.innerHTML = `
    <h2>Shelter Statistics</h2>
    <p>Total Animals: ${animals.length}</p>
    <p>Dogs: ${dogsCount}</p>
    <p>Cats: ${cats.length}</p>
    <p>Total Prices: ${totalPrice}</p>
`

let title = document.getElementById("title")

console.log(title.innerText)
console.log(shelterInfo.textContent)