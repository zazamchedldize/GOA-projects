// 5)შექმენი მშობელი კლასი Product.

// კონსტრუქტორი:
// - name
// - price
// - brand
// მეთოდები:
// - showInfo() — გამოიტანს პროდუქტის ინფორმაციას.
// - showPrice() — გამოიტანს პროდუქტის ფასს.
// შექმენი სამი შვილი კლასი:

// Phone
// - storage — მეხსიერება.
// - camera — კამერის მონაცემი.
// - მეთოდი takePhoto() — გამოიტანს, რომ ტელეფონი იღებს ფოტოს.
// Laptop
// - ram — ოპერატიული მეხსიერება.
// - processor — პროცესორი.
// - მეთოდი runProgram() — გამოიტანს, რომ ლეპტოპი პროგრამას უშვებს.
// Headphones
// - wireless — უსადენოა თუ სადენიანი.
// - battery — ელემენტის ხანგრძლივობა.
// - მეთოდი playMusic() — გამოიტანს, რომ ყურსასმენები უკრავს მუსიკას.
// დავალება:
// 1. შექმენი მშობელი და სამი შვილი კლასი.
// 2. გამოიყენე extends, constructor, super და this.
// 3. თითოეულ კლასში დაამატე საკუთარი თვისებები და მეთოდები.
// 4. შექმენი თითოეული პროდუქტის მინიმუმ ორი ობიექტი.
// 5. ყველა ობიექტზე გამოიძახე მშობელი კლასის მეთოდები.
// 6. გამოიძახე თითოეული შვილი კლასის საკუთარი მეთოდი.
// 7. ყველა ობიექტი გამოიტანე კონსოლში.

class Product {
    constructor(name, price, brand) {
        this.name = name
        this.price = price
        this.brand = brand
    }

    showInfo() {
        console.log(`${this.name} - ${this.brand} - ${this.price}₾`)
    }

    showPrice() {
        console.log(`${this.price}₾`)
    }
}

class Phone extends Product {
    constructor(name, price, brand, storage, camera) {
        super(name, price, brand)
        this.storage = storage
        this.camera = camera
    }

    takePhoto() {
        console.log(`${this.name} იღებს ფოტოს`)
    }
}

class Laptop extends Product {
    constructor(name, price, brand, ram, processor) {
        super(name, price, brand)
        this.ram = ram
        this.processor = processor
    }

    runProgram() {
        console.log(`${this.name} უშვებს პროგრამას`)
    }
}

class Headphones extends Product {
    constructor(name, price, brand, wireless, battery) {
        super(name, price, brand)
        this.wireless = wireless
        this.battery = battery
    }

    playMusic() {
        console.log(`${this.name} უკრავს მუსიკას`)
    }
}

const phone1 = new Phone("Galaxy S24", 2200, "Samsung", "256GB", "50MP")
const phone2 = new Phone("iPhone 14", 2500, "Apple", "128GB", "12MP")
const laptop1 = new Laptop("IdeaPad 5", 1800, "Lenovo", "16GB", "Intel Core i5")
const laptop2 = new Laptop("Pavilion 15", 2100, "HP", "8GB", "AMD Ryzen 5")
const headphones1 = new Headphones("WH-1000XM4", 800, "Sony", true, "30 საათი")
const headphones2 = new Headphones("HD 450BT", 450, "Sennheiser", true, "25 საათი")

console.log(phone1)
console.log(phone2)
console.log(laptop1)
console.log(laptop2)
console.log(headphones1)
console.log(headphones2)
phone1.showInfo()
phone1.showPrice()
phone1.takePhoto()
phone2.showInfo()
phone2.showPrice()
phone2.takePhoto()
laptop1.showInfo()
laptop1.showPrice()
laptop1.runProgram()
laptop2.showInfo()
laptop2.showPrice()
laptop2.runProgram()
headphones1.showInfo()
headphones1.showPrice()
headphones1.playMusic()
headphones2.showInfo()
headphones2.showPrice()
headphones2.playMusic()