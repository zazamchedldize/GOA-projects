// შექმენი class სახელად BankAcc

// კონსტრუქტორში უნდა გქონდეთ მომხმარებლის სახელი და აქაუნთის ნომერი

// 1. შექმენით Private Property #balance, რომლის საწყისი მნიშვნელობა იქნება 1000.
// 2. შექმენით Getter balance, რომელიც დააბრუნებს ანგარიშზე არსებულ თანხას.
//    - თუ თანხა 0 ია დააბრუნოს "broke"
//    - სხვა შემთხვევაშ დააბრუნოს თანხა
// 3. შექმენით Setter balance, რომელიც მიიღებს ახალ თანხას, მაგრამ:
//    - თუ თანხა 0-ზე ნაკლებია, დაბეჭდოს "Invalid balance!".
//    - სხვა შემთხვევაში განაახლოს ანგარიშის ბალანსი.
// 4. შექმენით მეთოდი deposit(amount), რომელიც ანგარიშზე დაამატებს თანხას.
// 5. შექმენით მეთოდი withdraw(amount), რომელიც ანგარიშიდან თანხას გამოიტანს, მაგრამ თუ ანგარიშზე საკმარისი თანხა არ არის, დაბეჭდოს "Not enough money!".
// 6. შექმენით მეთოდი showAccountInfo(), რომელიც დაბეჭდავს:
//    - მფლობელის სახელს;
//    - ანგარიშის ნომერს;
//    - მიმდინარე ბალანსს.
// შექმენით ორი ანგარიში და ორივე ანგარიშზე გამოიძახეთ ყველა მეთოდი რაც ამ კლასს გააჩნია


class BankAcc {
    #balance = 1000

    constructor(name, accNum) {
        this.name = name
        this.accNum = accNum
    }

    get balance() {
        if(this.#balance === 0) {
            return "broke"
        } else {
            return this.#balance
        }
    }

    set balance(newBalance) {
        if(newBalance < 0) {
            console.log("Invalid balance!")
        } else {
            this.#balance = newBalance
        }
    }

    deposit(amount) {
        this.#balance += amount
    }

    withdraw(amount) {
        if(amount > this.#balance) {
            console.log("Not enough money!")
        } else {
            this.#balance -= amount
        }
    }

    showAccountInfo() {
        console.log(this.name, this.accNum, this.balance)
    }
}

let acc1 = new BankAcc("Zaza", 12345)
let acc2 = new BankAcc("Giorgi", 67890)

acc1.deposit(500)
acc1.withdraw(200)
acc1.showAccountInfo()
console.log(acc1.balance)
acc1.balance = 3000
acc2.deposit(1000)
acc2.withdraw(500)
acc2.showAccountInfo()
console.log(acc2.balance)
acc2.balance = 2000
