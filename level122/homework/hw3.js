// 3)შექმენი მშობელი კლასი Character.

// კონსტრუქტორის პარამეტრები:
// - name
// - health
// - level
// მეთოდები:
// - introduce() — გამოიტანს პერსონაჟის სახელსა და დონეს.
// - showHealth() — გამოიტანს პერსონაჟის ჯანმრთელობის რაოდენობას.
// შექმენი სამი შვილი კლასი:

// Warrior
// - weapon — იარაღის სახელი.
// - მეთოდი attack() — გამოიტანს, რომ მებრძოლი თავს ესხმის მოწინააღმდეგეს კონკრეტული იარაღით.
// Mage
// - magicType — მაგიის ტიპი.
// - მეთოდი castSpell() — გამოიტანს, რომ ჯადოქარი იყენებს კონკრეტული ტიპის მაგიას.
// Archer
// - arrowCount — ისრების რაოდენობა.
// - მეთოდი shoot() — გამოიტანს, რომ მშვილდოსანი ისვრის ისარს.
// დავალება:
// 1. სამივე კლასი უნდა მემკვიდრეობდეს Character-ისგან.
// 2. თითოეულ კლასში გამოიყენე super().
// 3. შექმენი თითოეული პერსონაჟის მინიმუმ ორი ობიექტი.
// 4. გამოიძახე მშობელი კლასის ორივე მეთოდი.
// 5. გამოიძახე თითოეული პერსონაჟის საკუთარი მეთოდი.
// 6. თითოეული ობიექტი გამოიტანე მთლიანად.

class Character {
    constructor(name, health, level) {
        this.name = name
        this.health = health
        this.level = level
    }

    introduce() {
        console.log(`${this.name} - ${this.level}`)
    }

    showHealth() {
        console.log(`${this.health}`)
    }
}

class Warrior extends Character {
    constructor(name, health, level, weapon) {
        super(name, health, level)
        this.weapon = weapon
    }

    attack() {
        console.log(`${this.name} თავს ესხმის მოწინააღმდეგეს ${this.weapon}-ით`)
    }
}

class Mage extends Character {
    constructor(name, health, level, magicType) {
        super(name, health, level)
        this.magicType = magicType
    }

    castSpell() {
        console.log(`${this.name} იყენებს ${this.magicType} მაგიას`)
    }
}

class Archer extends Character {
    constructor(name, health, level, arrowCount) {
        super(name, health, level)
        this.arrowCount = arrowCount
    }

    shoot() {
        console.log(`${this.name} ისვრის ${this.arrowCount} ისარს`)
    }
}

const warrior1 = new Warrior("Thor", 100, 10, "Mjolnir")
const warrior2 = new Warrior("Steve", 90, 8, "Shield")
const mage1 = new Mage("Wanda", 80, 15, "Chaos")
const mage2 = new Mage("Doctor Strange", 85, 12, "Time")
const archer1 = new Archer("Clint", 75, 9, 30)
const archer2 = new Archer("Legolas", 90, 11, 50)

console.log(warrior1)
console.log(warrior2)
console.log(mage1)
console.log(mage2)
console.log(archer1)
console.log(archer2)
warrior1.introduce()
warrior1.showHealth()
warrior1.attack()
warrior2.introduce()
warrior2.showHealth()
warrior2.attack()
mage1.introduce()
mage1.showHealth()
mage1.castSpell()
mage2.introduce()
mage2.showHealth()
mage2.castSpell()
archer1.introduce()
archer1.showHealth()
archer1.shoot()
archer2.introduce()
archer2.showHealth()
archer2.shoot()