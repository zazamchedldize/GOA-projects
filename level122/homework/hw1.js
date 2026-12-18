// 1)შექმენი მშობელი კლასი Vehicle, რომელსაც ექნება შემდეგი თვისებები:
// - brand — მწარმოებელი;
// - model — მოდელი;
// - year — გამოშვების წელი.
// კლასში შექმენი ორი მეთოდი:
// - start() — გამოიტანს, რომ კონკრეტული მანქანა დაიქოქა.
// - stop() — გამოიტანს, რომ კონკრეტული მანქანა გაჩერდა.
// შექმენი ორი შვილი კლასი:

// Car
// - დამატებითი თვისება: doors — კარების რაოდენობა.
// - მეთოდი: drive() — გამოიტანს, რომ მანქანა მოძრაობს.
// Motorcycle
// - დამატებითი თვისება: engine — ძრავის მოცულობა.
// - მეთოდი: wheelie() — გამოიტანს, რომ მოტოციკლი მოძრაობს უკანა ბორბლით.
// დავალება:
// 1. ორივე შვილი კლასი უნდა მემკვიდრეობდეს Vehicle-ისგან.
// 2. გამოიყენე super() მშობელი კლასის თვისებების მისაღებად.
// 3. შექმენი მინიმუმ ერთი Car და ერთი Motorcycle ობიექტი.
// 4. გამოიტანე ორივე ობიექტი მთლიანად.
// 5. გამოიძახე როგორც მშობელი, ასევე შვილი კლასების მეთოდები.


class Vehicle {
    constructor(brand, model, year) {
        this.brand = brand
        this.model = model
        this.year = year
    }

    start() {
        console.log(`${this.brand} ${this.model} დაიქოქა`)
    }

    stop() {
        console.log(`${this.brand} ${this.model} გაჩერდა`)
    }
}

class Car extends Vehicle {
    constructor(brand, model, year, doors) {
        super(brand, model, year)
        this.doors = doors
    }

    drive() {
        console.log(`${this.brand} ${this.model} მოძრაობს`)
    }
}

class Motorcycle extends Vehicle {
    constructor(brand, model, year, engine) {
        super(brand, model, year)
        this.engine = engine
    }

    wheelie() {
        console.log(`${this.brand} ${this.model} მოძრაობს უკანა ბორბლით`)
    }
}

const car1 = new Car("BMW", "M5", 2024, 4)
const motorcycle1 = new Motorcycle("Yamaha", "R1", 2023, 1000)

console.log(car1)
console.log(motorcycle1)

car1.start()
car1.drive()
car1.stop()

motorcycle1.start()
motorcycle1.wheelie()
motorcycle1.stop()
