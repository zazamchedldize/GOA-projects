// 2)შექმენი მშობელი კლასი Person.

// კონსტრუქტორს გადაეცემა:
// - name
// - surname
// - age
// შექმენი მეთოდი introduce(), რომელიც გამოიტანს ადამიანის სრულ სახელსა და ასაკს.

// შექმენი ორი შვილი კლასი:

// Student
// - grade — კლასი, რომელშიც სწავლობს.
// - subject — საყვარელი საგანი.
// - მეთოდი study() — გამოიტანს, რომ მოსწავლე სწავლობს კონკრეტულ საგანს.
// Teacher
// - salary — ხელფასი.
// - subject — საგანი, რომელსაც ასწავლის.
// - მეთოდი teach() — გამოიტანს, რომ მასწავლებელი ასწავლის კონკრეტულ საგანს.
// დავალება:
// 1. გამოიყენე extends და super.
// 2. ორივე კლასში დაამატე საკუთარი თვისებები.
// 3. შექმენი ორი მოსწავლე და ორი მასწავლებელი.
// 4. გამოიძახე ყველა ობიექტის introduce() მეთოდი.
// 5. გამოიძახე თითოეული შვილი კლასის საკუთარი მეთოდი.


class Person {
    constructor(name, surname, age) {
        this.name = name
        this.surname = surname
        this.age = age
    }

    introduce() {
        console.log(`${this.name} ${this.surname} - ${this.age}`)
    }
}

class Student extends Person {
    constructor(name, surname, age, grade, subject) {
        super(name, surname, age)
        this.grade = grade
        this.subject = subject
    }

    study() {
        console.log(`${this.name} ${this.surname} სწავლობს ${this.subject}-ს`)
    }
}

class Teacher extends Person {
    constructor(name, surname, age, salary, subject) {
        super(name, surname, age)
        this.salary = salary
        this.subject = subject
    }

    teach() {
        console.log(`${this.name} ${this.surname} ასწავლის ${this.subject}-ს`)
    }
}

const student1 = new Student("ზაზა", "მჭედლიძე", 16, 10, "ფიზიკა")
const student2 = new Student("ლუკა", "მურცხვალაძე", 16, 10, "ქიმია")
const teacher1 = new Teacher("ლაშა", "გრიგალაშვილი", 40, 2000, "ქიმია")
const teacher2 = new Teacher("გიორგი", "გიორგაძე", 45, 2500, "ფიზიკა")

console.log(student1)
console.log(student2)
console.log(teacher1)
console.log(teacher2)
student1.introduce()
student1.study()
student2.introduce()
student2.study()
teacher1.introduce()
teacher1.teach()
teacher2.introduce()
teacher2.teach()
