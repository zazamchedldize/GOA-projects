// 2)შექმენით კლასი Person.

// მას უნდა ჰქონდეს:
// - constructor(name, age, city).
// - Private Property #age, რომლის საწყისი მნიშვნელობა იქნება constructor-იდან მიღებული ასაკი.
// - Getter age, რომელიც დააბრუნებს ასაკს.
// - Setter age, რომელიც შეცვლის ასაკს, მაგრამ არ დაუშვებს 0-ზე ნაკლებ მნიშვნელობას.
// - მეთოდი introduce(), რომელიც გამოიტანს ადამიანის ინფორმაციას.
// შექმენით კლასი Student, რომელიც იქნება Person კლასის მემკვიდრე.
// - გამოიყენეთ extends და super.
// - დაამატეთ university და course.
// - შექმენით Private Property #grade, რომლის საწყისი მნიშვნელობა იქნება 0.
// - შექმენით Getter და Setter grade.
// - Setter-მა უნდა დაუშვას მხოლოდ 0-დან 100-ის ჩათვლით ქულები.
// - შექმენით მეთოდი addGrade(points), რომელიც გაზრდის სტუდენტის ქულას.
// - შექმენით მეთოდი showStudentInfo(), რომელიც გამოიტანს სტუდენტის სრულ ინფორმაციას.
// შექმენით 3 სტუდენტი, შეუცვალეთ ასაკი და ქულები, გამოიძახეთ მეთოდები და გამოიტანეთ მათი ინფორმაცია.


class Person {
    #age

    constructor(name, age, city) {
        this.name = name
        this.#age = age
        this.city = city
    }

    get age() {
        return this.#age
    }

    set age(newAge) {
        if(newAge < 0) {
            console.log("Invalid Age")
        } else {
            this.#age = newAge
        }
    }

    introduce() {
        console.log(this.name, this.age, this.city)
    }
}

class Student extends Person {
    #grade = 0

    constructor(name, age, city, university, course) {
        super(name, age, city)
        this.university = university
        this.course = course
    }

    get grade() {
        return this.#grade
    }

    set grade(newGrade) {
        if(newGrade >= 0 && newGrade <= 100) {
            this.#grade = newGrade
        } else {
            console.log("Invalid Grade")
        }
    }

    addGrade(points) {
        if(this.#grade + points <= 100 && points > 0) {
            this.#grade += points
        } else {
            console.log("Invalid Points")
        }
    }

    showStudentInfo() {
        console.log(this.name, this.age, this.city, this.university, this.course, this.grade)
    }
}

let student1 = new Student("Gio", 18, "Tbilisi", "TSU", 1)
let student2 = new Student("Nika", 19, "Batumi", "BTU", 2)
let student3 = new Student("Ana", 20, "Kutaisi", "KIU", 3)

student1.age = 19
student2.age = 20
student3.age = 21
student1.addGrade(50)
student1.addGrade(30)
student2.addGrade(70)
student3.addGrade(90)
student1.introduce()
student2.introduce()
student3.introduce()
student1.showStudentInfo()
student2.showStudentInfo()
student3.showStudentInfo()
