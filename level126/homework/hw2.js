// 2)HTML-ში შექმენით:
// - h1 — „Online Shop“
// - 6 პროდუქტის div, საერთო კლასით product.
// - თითოეულ პროდუქტში:
//   - h2 — პროდუქტის სახელი.
//   - p — პროდუქტის ფასი.
//   - p — პროდუქტის კატეგორია.
// - ერთი div კლასით discount, რომელშიც იქნება რამდენიმე ჩაშენებული HTML თეგი.
// JavaScript-ში შეასრულეთ:
// 1. querySelectorAll()-ით წამოიღეთ ყველა პროდუქტი.
// 2. for ციკლით გამოიტანეთ თითოეული პროდუქტის innerText.
// 3. თითოეული პროდუქტის ინდექსიც გამოიტანეთ.
// 4. getElementsByTagName()-ით წამოიღეთ ყველა h2 და გამოიტანეთ მათი ტექსტები.
// 5. getElementsByClassName()-ით წამოიღეთ ყველა product ელემენტი და for ციკლით გამოიტანეთ მათი innerHTML.
// 6. discount ელემენტზე გამოიყენეთ სამივე თვისება: innerText, textContent, innerHTML.

let products = document.querySelectorAll(".product")
for(let i = 0; i < products.length; i++) {
    console.log(i + 1, products[i].innerText)
}

let h2 = document.getElementsByTagName("h2")
for(let i = 0; i < h2.length; i++) {
    console.log(h2[i].innerText)
}

let product = document.getElementsByClassName("product")
for(let i = 0; i < product.length; i++) {
    console.log(product[i].innerHTML)
}

let discount = document.getElementsByClassName("discount")
for(let i = 0; i < discount.length; i++) {
    console.log(discount[i].innerText, discount[i].textContent, discount[i].innerHTML)
}