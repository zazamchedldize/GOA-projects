// 4)შექმენი მშობელი კლასი LibraryItem.

// კონსტრუქტორი:
// - title
// - author
// - year
// მეთოდები:
// - showInfo() — გამოიტანს წიგნის ან ჟურნალის ინფორმაციას.
// - getAge() — დააბრუნებს, რამდენი წელი გავიდა გამოცემიდან. გამოიყენე return.
// შექმენი ორი შვილი კლასი:

// Book
// - pages — გვერდების რაოდენობა.
// - genre — ჟანრი.
// - მეთოდი read() — გამოიტანს, რომ წიგნს კითხულობენ.
// Magazine
// - issueNumber — გამოცემის ნომერი.
// - month — გამოცემის თვე.
// - მეთოდი open() — გამოიტანს ჟურნალის გახსნის შეტყობინებას.
// დავალება:
// 1. გამოიყენე მემკვიდრეობა.
// 2. ორივე შვილ კლასში დაამატე საკუთარი კონსტრუქტორი.
// 3. გამოიყენე super().
// 4. შექმენი მინიმუმ ორი წიგნი და ორი ჟურნალი.
// 5. ყველა ობიექტზე გამოიძახე showInfo().
// 6. გამოიძახე getAge() და მიღებული შედეგი გამოიტანე.
// 7. გამოიძახე შვილ კლასებში შექმნილი მეთოდები.

class LibraryItem {
    constructor(title, author, year) {
        this.title = title
        this.author = author
        this.year = year
    }

    showInfo() {
        console.log(`${this.title} - ${this.author} - ${this.year}`)
    }

    getAge() {
        return new Date().getFullYear() - this.year
    }
}

class Book extends LibraryItem {
    constructor(title, author, year, pages, genre) {
        super(title, author, year)
        this.pages = pages
        this.genre = genre
    }

    read() {
        console.log(`${this.title} წიგნს კითხულობენ`)
    }
}

class Magazine extends LibraryItem {
    constructor(title, author, year, issueNumber, month) {
        super(title, author, year)
        this.issueNumber = issueNumber
        this.month = month
    }

    open() {
        console.log(`${this.title} ჟურნალი გაიხსნა`)
    }
}

const book1 = new Book("დათა თუთაშხია", "ჭაბუა ამირეჯიბი", 1973, 720, "რომანი")
const book2 = new Book("შერლოკ ჰოლმსი", "არტურ კონან დოილი", 1892, 280, "დეტექტივი")
const magazine1 = new Magazine("National Geographic", "სხვადასხვა ავტორი", 2019, 12, "მაისი")
const magazine2 = new Magazine("Forbes", "სხვადასხვა ავტორი", 2022, 8, "სექტემბერი")

console.log(book1)
console.log(book2)
console.log(magazine1)
console.log(magazine2)
book1.showInfo()
console.log(book1.getAge())
book1.read()
book2.showInfo()
console.log(book2.getAge())
book2.read()
magazine1.showInfo()
console.log(magazine1.getAge())
magazine1.open()
magazine2.showInfo()
console.log(magazine2.getAge())
magazine2.open()