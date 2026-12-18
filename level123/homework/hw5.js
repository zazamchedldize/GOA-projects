// 5)შექმენით კლასი Character.

// Properties:
// - name
// - level
// - #health — საწყისი მნიშვნელობა 100.
// - #energy — საწყისი მნიშვნელობა 100.
// Getter / Setter:
// - Getter და Setter health.
// - Getter და Setter energy.
// - ორივე მნიშვნელობა უნდა იყოს 0-დან 100-ის ჩათვლით.
// Methods:

// 1. takeDamage(damage)
// - შეამოწმოს, არის თუ არა დაზიანება დადებითი.
// - შეამციროს სიცოცხლე.
// - თუ სიცოცხლე 0 გახდება, გამოიტანოს "Character defeated!".
// 2. heal(amount)
// - შეამოწმოს, არის თუ არა რაოდენობა დადებითი.
// - თუ სიცოცხლე უკვე 100-ია, მკურნალობა არ შესრულდეს.
// - თუ დამატებული სიცოცხლე 100-ს აჭარბებს, სიცოცხლე მაქსიმუმ 100-მდე გაიზარდოს.
// 3. rest()
// - ენერგია გაზარდოს 30-ით.
// - არ დაუშვას ენერგიის 100-ზე მეტით გაზრდა.
// 4. showStats() — გამოიტანოს პერსონაჟის ყველა მონაცემი.

// შექმენით კლასი Warrior, რომელიც მიიღებს Character კლასის თვისებებს.
// - დაამატეთ weapon.
// - დაამატეთ attackPower.
// - გამოიყენეთ super.
// - დაამატეთ Private Property #coins, საწყისი მნიშვნელობით 0.
// - შექმენით Getter და Setter coins.
// დამატებითი Methods:

// 1. attack(enemy)
// - შეამოწმოს, აქვს თუ არა თავდამსხმელს საკმარისი ენერგია (20).
// - შეამოწმოს, ცოცხალია თუ არა ორივე პერსონაჟი.
// - თუ პირობები სრულდება, შეამციროს მოწინააღმდეგის სიცოცხლე attackPower-ის მიხედვით.
// - თავდამსხმელს შეუმციროს ენერგია 20-ით.
// - შეტევის წარმატებით შესრულების შემთხვევაში დაამატოს 10 მონეტა.
// 2. buyPotion(price)
// - შეამოწმოს, აქვს თუ არა საკმარისი მონეტები.
// - თუ აქვს, შეამციროს მონეტები და აღუდგინოს 30 სიცოცხლე.
// - თუ სიცოცხლე უკვე 100-ია, ყიდვა არ შესრულდეს.
// 3. showWarriorInfo() — გამოიტანოს ყველა მონაცემი, მათ შორის იარაღი და მონეტები.

// შესამოწმებელი მოქმედებები:

// შექმენით 3 Warrior. ჩაატარეთ შეტევები ერთმანეთზე, აღადგინეთ ენერგია, შეიძინეთ Potion და შეამოწმეთ მონეტებისა და სიცოცხლის ცვლილებები.


class Character {
    #health = 100
    #energy = 100

    constructor(name, level) {
        this.name = name
        this.level = level
    }

    get health() {
        return this.#health
    }

    set health(newHealth) {
        if(newHealth >= 0 && newHealth <= 100) {
            this.#health = newHealth
        } else {
            console.log("Invalid Health")
        }
    }

    get energy() {
        return this.#energy
    }

    set energy(newEnergy) {
        if(newEnergy >= 0 && newEnergy <= 100) {
            this.#energy = newEnergy
        } else {
            console.log("Invalid Energy")
        }
    }

    takeDamage(damage) {
        if(damage > 0) {
            this.#health -= damage

            if(this.#health < 0) {
                this.#health = 0
            }

            if(this.#health === 0) {
                console.log("Character defeated!")
            }
        }
    }

    heal(amount) {
        if(amount > 0 && this.#health < 100) {
            this.#health += amount

            if(this.#health > 100) {
                this.#health = 100
            }
        }
    }

    rest() {
        this.#energy += 30

        if(this.#energy > 100) {
            this.#energy = 100
        }
    }

    showStats() {
        console.log(this.name, this.level, this.health, this.energy)
    }
}

class Warrior extends Character {
    #coins = 0

    constructor(name, level, weapon, attackPower) {
        super(name, level)
        this.weapon = weapon
        this.attackPower = attackPower
    }

    get coins() {
        return this.#coins
    }

    set coins(newCoins) {
        if(newCoins >= 0) {
            this.#coins = newCoins
        } else {
            console.log("Invalid Coins")
        }
    }

    attack(enemy) {
        if(this.energy >= 20 && this.health > 0 && enemy.health > 0) {
            enemy.takeDamage(this.attackPower)
            this.energy -= 20
            this.#coins += 10
        } else {
            console.log("Cannot Attack")
        }
    }

    buyPotion(price) {
        if(price > 0 && this.coins >= price && this.health < 100) {
            this.coins -= price
            this.health += 30

            if(this.health > 100) {
                this.health = 100
            }
        } else {
            console.log("Cannot Buy Potion")
        }
    }

    showWarriorInfo() {
        this.showStats()
        console.log(this.weapon, this.attackPower, this.coins)
    }
}

let warrior1 = new Warrior("Gio", 10, "Sword", 30)
let warrior2 = new Warrior("Nika", 8, "Axe", 25)
let warrior3 = new Warrior("Luka", 12, "Bow", 20)

warrior1.attack(warrior2)
warrior2.attack(warrior1)
warrior3.attack(warrior1)
warrior1.rest()
warrior2.rest()
warrior3.rest()
warrior1.attack(warrior3)
warrior2.attack(warrior3)
warrior1.buyPotion(20)
warrior2.buyPotion(10)
warrior1.showWarriorInfo()
warrior2.showWarriorInfo()
warrior3.showWarriorInfo()
