// 7)const phone = {
//     brand: "Samsung",
//     model: "S24",
//     price: 2500,
//     color: "Black",
//     storage: 256,
//     battery: 95
// };


// 1. დესტრუქტურიზაციით შეინახე brand და model.
// 2. დანარჩენი თვისებები შეინახე Rest-ის გამოყენებით.
// 3. შექმენი ახალი ობიექტი Spread-ის გამოყენებით.
// 4. შეცვალე ტელეფონის ფასი 2200-ით.
// 5. შეცვალე ფერი "White"-ით.
// 6. დაამატე ახალი თვისება isAvailable: true.

const phone = {
    brand: "Samsung",
    model: "S24",
    price: 2500,
    color: "Black",
    storage: 256,
    battery: 95
}

let { brand, model, ...rest } = phone

let newPhone = {
    ...phone,
    price: 2200,
    color: "White",
    isAvailable: true
}

console.log(brand)
console.log(model)
console.log(rest)
console.log(newPhone)