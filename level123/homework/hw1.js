// 1)შექმენით კლასი Product, რომელსაც ექნება:
// - constructor-ში მიიღოს name, price, category.
// - შექმენით Private Property #stock, რომლის საწყისი მნიშვნელობა იქნება 10.
// - შექმენით Getter stock, რომელიც დააბრუნებს პროდუქტის რაოდენობას.
// - შექმენით Setter stock, რომელიც შეცვლის რაოდენობას, მაგრამ არ უნდა დაუშვას უარყოფითი მნიშვნელობის მინიჭება.
// - შექმენით მეთოდი sell(quantity), რომელიც შეამცირებს პროდუქტის რაოდენობას.
// - შექმენით მეთოდი restock(quantity), რომელიც გაზრდის პროდუქტის რაოდენობას.
// - შექმენით მეთოდი showInfo(), რომელიც გამოიტანს პროდუქტის სრულ ინფორმაციას.
// შექმენით მეორე კლასი DiscountProduct, რომელიც იქნება Product კლასის მემკვიდრე.
// - გამოიყენეთ extends და super.
// - დაამატეთ ახალი Property discount.
// - შექმენით მეთოდი getFinalPrice(), რომელიც დააბრუნებს ფასს ფასდაკლების გათვალისწინებით.
// - გადააწერეთ showInfo() მეთოდი ისე, რომ დამატებით ფასდაკლებაც გამოიტანოს.
// შექმენით მინიმუმ 2 პროდუქტი და გამოიძახეთ ყველა მეთოდი.


class Product {
    #stock = 10

    constructor(name, price, category) {
        this.name = name
        this.price = price
        this.category = category
    }

    get stock() {
        return this.#stock
    }

    set stock(newStock) {
        if(newStock < 0) {
            console.log("Invalid Stock")
        } else {
            this.#stock = newStock
        }
    }

    sell(quantity) {
        if(quantity > 0 && quantity <= this.#stock) {
            this.#stock -= quantity
        } else {
            console.log("Invalid Quantity")
        }
    }

    restock(quantity) {
        if(quantity > 0) {
            this.#stock += quantity
        }
    }

    showInfo() {
        console.log(this.name, this.price, this.category, this.#stock)
    }
}

class DiscountProduct extends Product {
    constructor(name, price, category, discount) {
        super(name, price, category)
        this.discount = discount
    }

    getFinalPrice() {
        return this.price - (this.price * this.discount / 100)
    }

    showInfo() {
        console.log(this.name, this.price, this.category, this.stock, this.discount)
    }
}

let product1 = new Product("Laptop", 2000, "Electronics")

let product2 = new DiscountProduct("Phone", 1500, "Electronics", 20)

product1.sell(3)
product1.restock(5)
product1.stock = 15
console.log(product1.stock)
product1.showInfo()
product2.sell(2)
product2.restock(4)
console.log(product2.stock)
console.log(product2.getFinalPrice())
product2.showInfo()
