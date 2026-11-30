// 2)შექმენი ფუნქცია createCart, რომელსაც გადაეცემა:
// - მომხმარებლის სახელი;
// - ...products — პროდუქტების სახელები.
// ფუნქციამ უნდა დააბრუნოს ობიექტი, რომელშიც იქნება მომხმარებლის სახელი და პროდუქტების მასივი.

// შემდეგ:
// 1. შექმენი მეორე მასივი სხვა პროდუქტებით.
// 2. Spread-ის გამოყენებით გააერთიანე ორივე მასივი.
// 3. მიღებული მასივი გადასცი ფუნქციას და შექმენი ახალი კალათა.

function createCart(name, ...products) {
    return {
        name: name,
        products: products,
    }
}

let list = createCart("Zaza", "Phone", "Laptop", "Ipad" )
let list2 = ["Playstation", "Pc"]

let list3 = [...list.products, ...list2]

let list4 = createCart("Zaza", ...list3)

