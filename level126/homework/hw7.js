// 7)7)HTML-ში შექმენით:
// - h1 — „My Online Shop“.
// - 10 პროდუქტის ბარათი კლასით product.
// - თითოეულ პროდუქტში:
//   - h2 — პროდუქტის სახელი.
//   - p — ფასი.
//   - p — კატეგორია.
//   - p — რაოდენობა საწყობში.
// - ერთი div კლასით shop-info.
// JavaScript-ში შეასრულეთ:
// 1. getElementsByClassName()-ით წამოიღეთ ყველა პროდუქტი.
// 2. for ციკლით გამოიტანეთ თითოეული პროდუქტის ინდექსი და innerText.
// 3. Array.from()-ით გადააქციეთ წამოღებული ელემენტები მასივად.
// 4. map()-ით შექმენით ახალი მასივი, რომელშიც იქნება მხოლოდ პროდუქტების სახელები.
// 5. filter()-ით მიიღეთ პროდუქტები, რომელთა ფასიც 100 ლარზე ნაკლებია.
// 6. find()-ით იპოვეთ პროდუქტი სახელად Laptop.
// 7. reduce()-ით გამოთვალეთ ყველა პროდუქტის ფასების ჯამი.
// 8. some()-ით შეამოწმეთ, არის თუ არა პროდუქტი, რომლის საწყობშიც რაოდენობა 0-ია.
// 9. if/else-ით თითოეული პროდუქტის საწყობის მდგომარეობა განსაზღვრეთ:
//    - 10-ზე მეტი — ბევრი მარაგია.
//    - 1-დან 10-მდე — მარაგი ცოტაა.
//    - 0 — ამოწურულია.
// 10. shop-info ელემენტზე გამოიყენეთ innerHTML და ჩასვით ახალი HTML სტრუქტურა, რომელშიც გამოჩნდება მაღაზიის სახელი და პროდუქტების რაოდენობა.

let products = document.getElementsByClassName("product")

for(let i = 0; i < products.length; i++) {
    console.log(i, products[i].innerText)
}

let productsArray = Array.from(products)

let names = productsArray.map(function(product) {
    return product.querySelector("h2").innerText
})

console.log(names)

let cheapProducts = productsArray.filter(function(product) {
    return Number(product.querySelector(".price").innerText) < 100
})

console.log(cheapProducts)

let laptop = productsArray.find(function(product) {
    return product.querySelector("h2").innerText === "Laptop"
})

console.log(laptop)

let totalPrice = productsArray.reduce(function(total, product) {
    return total + Number(product.querySelector(".price").innerText)
}, 0)

console.log(totalPrice)

let emptyStock = productsArray.some(function(product) {
    return Number(product.querySelector(".quantity").innerText) === 0
})

console.log(emptyStock)

for(let i = 0; i < productsArray.length; i++) {
    let quantity = Number(productsArray[i].querySelector(".quantity").innerText)

    if(quantity > 10) {
        console.log("ბევრი მარაგია")
    } else if(quantity >= 1) {
        console.log("მარაგი ცოტაა")
    } else {
        console.log("ამოწურულია")
    }
}

let shopInfo = document.getElementsByClassName("shop-info")

shopInfo[0].innerHTML = `
    <h2>My Online Shop</h2>
    <p>პროდუქტების რაოდენობა: ${productsArray.length}</p>
`