// 3)3)შექმენით კლასი BankAccount.
// - constructor(owner, accountNumber).
// - Private Property #balance, საწყისი მნიშვნელობით 1000.
// - Getter balance.
// - Setter balance, რომელიც არ დაუშვებს უარყოფითი თანხის მინიჭებას.
// - მეთოდი deposit(amount), რომელიც დაამატებს თანხას.
// - მეთოდი withdraw(amount), რომელიც გამოიტანს თანხას, თუ საკმარისი ბალანსია.
// - მეთოდი showAccountInfo(), რომელიც გამოიტანს ანგარიშის ინფორმაციას.
// შექმენით კლასი PremiumAccount, რომელიც მემკვიდრეობით მიიღებს BankAccount კლასს.
// - გამოიყენეთ extends და super.
// - დაამატეთ cashbackPercent.
// - შექმენით Private Property #bonusBalance, საწყისი მნიშვნელობით 0.
// - შექმენით Getter და Setter bonusBalance.
// - Setter-მა არ უნდა დაუშვას უარყოფითი ბონუსის მინიჭება.
// - გადააწერეთ withdraw(amount) მეთოდი ისე, რომ ყოველი წარმატებული თანხის გამოტანის შემდეგ მომხმარებელს დაერიცხოს Cashback.
// - შექმენით მეთოდი useBonus(amount), რომელიც გამოიყენებს დაგროვილ ბონუსს.
// - გადააწერეთ showAccountInfo() მეთოდი და გამოიტანეთ როგორც ძირითადი ბალანსი, ასევე ბონუსი.
// შექმენით მინიმუმ 2 ჩვეულებრივი ანგარიში და 2 Premium ანგარიში. შეასრულეთ თანხის შეტანა, გამოტანა და ბონუსების გამოყენება.


class BankAccount {
    #balance = 1000

    constructor(owner, accountNumber) {
        this.owner = owner
        this.accountNumber = accountNumber
    }

    get balance() {
        return this.#balance
    }

    set balance(newBalance) {
        if(newBalance < 0) {
            console.log("Invalid Balance")
        } else {
            this.#balance = newBalance
        }
    }

    deposit(amount) {
        if(amount > 0) {
            this.#balance += amount
        }
    }

    withdraw(amount) {
        if(amount > 0 && amount <= this.#balance) {
            this.#balance -= amount
        } else {
            console.log("Insufficient Balance")
        }
    }

    showAccountInfo() {
        console.log(this.owner, this.accountNumber, this.balance)
    }
}

class PremiumAccount extends BankAccount {
    #bonusBalance = 0

    constructor(owner, accountNumber, cashbackPercent) {
        super(owner, accountNumber)
        this.cashbackPercent = cashbackPercent
    }

    get bonusBalance() {
        return this.#bonusBalance
    }

    set bonusBalance(newBonus) {
        if(newBonus < 0) {
            console.log("Invalid Bonus")
        } else {
            this.#bonusBalance = newBonus
        }
    }

    withdraw(amount) {
        if(amount > 0 && amount <= this.balance) {
            super.withdraw(amount)
            this.#bonusBalance += amount * this.cashbackPercent / 100
        } else {
            console.log("Insufficient Balance")
        }
    }

    useBonus(amount) {
        if(amount > 0 && amount <= this.#bonusBalance) {
            this.#bonusBalance -= amount
        } else {
            console.log("Insufficient Bonus")
        }
    }

    showAccountInfo() {
        console.log(this.owner, this.accountNumber, this.balance, this.bonusBalance)
    }
}

let account1 = new BankAccount("Gio", 12345)
let account2 = new BankAccount("Nika", 67890)

let premium1 = new PremiumAccount("Ana", 11111, 5)
let premium2 = new PremiumAccount("Luka", 22222, 10)

account1.deposit(500)
account1.withdraw(200)
account2.deposit(1000)
account2.withdraw(500)
premium1.deposit(1000)
premium1.withdraw(500)
premium1.useBonus(10)
premium2.deposit(2000)
premium2.withdraw(1000)
premium2.useBonus(50)
account1.showAccountInfo()
account2.showAccountInfo()
premium1.showAccountInfo()
premium2.showAccountInfo()
