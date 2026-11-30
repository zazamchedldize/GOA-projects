// 10const order = {
//     orderId: 101,
//     customer: "Goga",
//     products: ["Laptop", "Mouse", "Keyboard", "Monitor"],
//     prices: [2500, 50, 120, 700],
//     city: "Tbilisi",
//     status: "Pending"
// };


// შეასრულე:
// 1. ობიექტის დესტრუქტურიზაციით შეინახე orderId, products და prices.
// 2. დანარჩენი თვისებები შეინახე Rest-ის გამოყენებით.
// 3. პროდუქტების მასივიდან დესტრუქტურიზაციით შეინახე პირველი ორი პროდუქტი, დანარჩენი კი Rest-ში.
// 4. Spread-ის გამოყენებით შექმენი ახალი პროდუქტების მასივი და დაამატე "Headphones".
// 5. ფასების მასივიდან შეინახე პირველი ორი ფასი, დანარჩენი კი Rest-ში.
// 6. Spread-ის გამოყენებით შექმენი ახალი ფასების მასივი და დაამატე 200.
// 7. შექმენი ახალი შეკვეთის ობიექტი Spread-ის გამოყენებით.
// 8. შეცვალე შეკვეთის სტატუსი "Completed"-ით.
// 9. გამოითვალე ახალი შეკვეთის პროდუქტების საერთო ღირებულება.

const order = {
    orderId: 101,
    customer: "Goga",
    products: ["Laptop", "Mouse", "Keyboard", "Monitor"],
    prices: [2500, 50, 120, 700],
    city: "Tbilisi",
    status: "Pending"
}

let { orderId, products, prices, ...rest } = order

let [product1, product2, ...otherProducts] = products

let newProducts = [...products, "Headphones"]

let [price1, price2, ...otherPrices] = prices

let newPrices = [...prices, 200]

let newOrder = {
    ...order,
    products: newProducts,
    prices: newPrices,
    status: "Completed"
}

let sum = 0

for (let price of newOrder.prices) {
    sum += price
}

console.log(orderId)
console.log(rest)
console.log(product1)
console.log(product2)
console.log(otherProducts)
console.log(newProducts)
console.log(price1)
console.log(price2)
console.log(otherPrices)
console.log(newPrices)
console.log(newOrder)
console.log("Total:", sum)