// 4)შექმენით კლასი BankAccount.

// Properties:
// - owner
// - accountNumber
// - #balance — საწყისი მნიშვნელობა 1000.
// - #transactions — ცარიელი სია.
// Getter / Setter:
// - Getter balance — აბრუნებს ანგარიშზე არსებულ თანხას.
// - Getter transactions — აბრუნებს შესრულებული ოპერაციების სიას.
// - Setter balance — არ უნდა დაუშვას უარყოფითი თანხის მინიჭება.
// Methods:

// 1. deposit(amount)
// - შეამოწმოს, არის თუ არა თანხა 0-ზე მეტი.
// - თუ სწორია, დაამატოს თანხა ბალანსზე.
// - ოპერაცია დაამატოს #transactions სიაში.
// - სხვა შემთხვევაში გამოიტანოს შეცდომის შეტყობინება.
// 2. withdraw(amount)
// - შეამოწმოს, არის თუ არა თანხა დადებითი.
// - შეამოწმოს, აქვს თუ არა მომხმარებელს საკმარისი თანხა.
// - თუ თანხა 500-ზე მეტია, დამატებით შეამოწმოს, აქვს თუ არა ანგარიშს მინიმუმ 1000 ლარი.
// - წარმატებული ოპერაციის შემთხვევაში შეამციროს ბალანსი და დაამატოს ოპერაცია სიაში.
// 3. transfer(otherAccount, amount)
// - შეამოწმოს გადარიცხვის თანხა.
// - შეამოწმოს, არის თუ არა საკმარისი ბალანსი.
// - თუ ყველაფერი სწორია, ერთი ანგარიშიდან გამოიტანოს თანხა და მეორე ანგარიშზე დაამატოს.
// - ორივე ანგარიშზე ჩაიწეროს შესაბამისი ოპერაცია.
// 4. showInfo() — გამოიტანოს მომხმარებლის ინფორმაცია, ბალანსი და ტრანზაქციები.

// შექმენით კლასი PremiumAccount, რომელიც მემკვიდრეობით მიიღებს BankAccount კლასს.
// - დაამატეთ cashbackPercent.
// - დაამატეთ Private Property #bonusBalance, საწყისი მნიშვნელობით 0.
// - შექმენით Getter და Setter bonusBalance.
// - გამოიყენეთ super.
// - შექმენით მეთოდი addCashback(amount), რომელიც დათვლის Cashback-ს და დაამატებს ბონუსის ბალანსს.
// - შექმენით მეთოდი useBonus(amount), რომელიც შეამოწმებს ბონუსის რაოდენობას და თუ საკმარისია, შეამცირებს ბონუსს.
// შესამოწმებელი მოქმედებები:
// - შექმენით 2 ჩვეულებრივი ანგარიში და 2 Premium ანგარიში.
// - შეიტანეთ თანხა.
// - გამოიტანეთ თანხა.
// - შეასრულეთ ანგარიშებს შორის გადარიცხვა.
// - გამოიყენეთ ბონუსი.
// - შეამოწმეთ ყველა ანგარიშის საბოლოო ბალანსი.


class BankAccount {
    #balance = 1000
    #transactions = []

    constructor(owner, accountNumber) {
        this.owner = owner
        this.accountNumber = accountNumber
    }

    get balance() {
        return this.#balance
    }

    get transactions() {
        return this.#transactions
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
            this.#transactions.push(`Deposited: ${amount}`)
        } else {
            console.log("Invalid Amount")
        }
    }

    withdraw(amount) {
        if(amount <= 0) {
            console.log("Invalid Amount")
        } else if(amount > this.#balance) {
            console.log("Insufficient Balance")
        } else if(amount > 500 && this.#balance < 1000) {
            console.log("Minimum Balance Required")
        } else {
            this.#balance -= amount
            this.#transactions.push(`Withdrawn: ${amount}`)
        }
    }

    transfer(otherAccount, amount) {
        if(amount <= 0) {
            console.log("Invalid Amount")
        } else if(amount > this.#balance) {
            console.log("Insufficient Balance")
        } else {
            this.#balance -= amount
            otherAccount.deposit(amount)

            this.#transactions.push(`Transferred: ${amount} to ${otherAccount.owner}`)
            otherAccount.transactions.push(`Received: ${amount} from ${this.owner}`)
        }
    }

    showInfo() {
        console.log(this.owner, this.accountNumber, this.balance, this.transactions)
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

    addCashback(amount) {
        if(amount > 0) {
            let cashback = amount * this.cashbackPercent / 100
            this.#bonusBalance += cashback
        }
    }

    useBonus(amount) {
        if(amount > 0 && amount <= this.#bonusBalance) {
            this.#bonusBalance -= amount
        } else {
            console.log("Insufficient Bonus")
        }
    }

    showInfo() {
        super.showInfo()
        console.log("Bonus:", this.bonusBalance)
    }
}

let account1 = new BankAccount("Gio", 12345)
let account2 = new BankAccount("Nika", 67890)
let premium1 = new PremiumAccount("Ana", 11111, 5)
let premium2 = new PremiumAccount("Luka", 22222, 10)

account1.deposit(500)
account2.deposit(1000)
premium1.deposit(2000)
premium2.deposit(3000)
account1.withdraw(200)
account2.withdraw(300)
premium1.withdraw(500)
premium2.withdraw(1000)
account1.transfer(account2, 300)
premium1.transfer(premium2, 400)
premium1.addCashback(500)
premium2.addCashback(1000)
premium1.useBonus(10)
premium2.useBonus(50)
account1.showInfo()
account2.showInfo()
premium1.showInfo()
premium2.showInfo()
