// 9)const employee = {
//     name: "Giorgi",
//     position: "Frontend Developer",
//     salary: 3000,
//     age: 25,
//     skills: ["HTML", "CSS", "JavaScript", "React"],
//     city: "Tbilisi"
// };


// შეასრულე:
// 1. ობიექტის დესტრუქტურიზაციით შეინახე name და skills.
// 2. დანარჩენი თვისებები შეინახე Rest-ში.
// 3. მასივის დესტრუქტურიზაციით შეინახე პირველი ორი უნარი, დანარჩენი კი Rest-ში.
// 4. Spread-ის გამოყენებით შექმენი ახალი უნარების მასივი და დაამატე "Node.js" და "MongoDB".
// 5. Spread-ის გამოყენებით შექმენი ახალი თანამშრომლის ობიექტი.
// 6. შეცვალე ხელფასი 4000-ით და დაამატე ახალი თვისება isSenior: true.

const employee = {
    name: "Giorgi",
    position: "Frontend Developer",
    salary: 3000,
    age: 25,
    skills: ["HTML", "CSS", "JavaScript", "React"],
    city: "Tbilisi"
}

let { name, skills, ...rest } = employee

let [skill1, skill2, ...otherSkills] = skills

let newSkills = [...skills, "Node.js", "MongoDB"]

let newEmployee = {
    ...employee,
    skills: newSkills,
    salary: 4000,
    isSenior: true
}

console.log(name)
console.log(skills)
console.log(rest)
console.log(skill1)
console.log(skill2)
console.log(otherSkills)
console.log(newSkills)
console.log(newEmployee)