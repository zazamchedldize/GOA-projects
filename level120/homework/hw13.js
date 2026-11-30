// 14)შექმენი კლასი University, რომელსაც ექნება:
// - name
// - city
// - studentsCount
// - faculties
// - isPublic
// შექმენი 3 უნივერსიტეტის ობიექტი.

class University {
    constructor(name, city, studentsCount, faculties, isPublic) {
        this.name = name
        this.city = city
        this.studentsCount = studentsCount
        this.faculties = faculties
        this.isPublic = isPublic
    }
}

let university1 = new University("Tbilisi State University", "Tbilisi", 25000, ["Law", "Medicine", "IT"], true)
let university2 = new University("Ilia State University", "Tbilisi", 16000, ["Science", "Business", "Arts"], true)
let university3 = new University("Caucasus University", "Tbilisi", 8000, ["Business", "Technology", "Law"], false)

console.log(university1)
console.log(university2)
console.log(university3)