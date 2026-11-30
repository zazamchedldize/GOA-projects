// 13)შექმენი კლასი Car, რომელსაც ექნება:
// - brand
// - model
// - year
// - color
// შექმენი 2 მანქანის ობიექტი განსხვავებული მონაცემებით.

class Car {
    constructor(brand, model, year, color) {
        this.brand = brand
        this.model = model
        this.year = year
        this.color = color
    }
}

let car1 = new Car("BMW", "M5", 2024, "Black")
let car2 = new Car("Mercedes", "C63", 2023, "White")

console.log(car1)
console.log(car2)