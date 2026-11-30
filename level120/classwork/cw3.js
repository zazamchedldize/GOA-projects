// 3)const employee = {
//     name: "Goga",
//     age: 22,
//     position: "Developer",
//     salary: 3000,
//     city: "Tbilisi",
//     experience: 3
// };


// პირობები:
// 1. დესტრუქტურიზაციის გამოყენებით ცალკე ცვლადებში შეინახე name და position.
// 2. დანარჩენი ყველა property შეინახე ...otherInfo ცვლადში.
// 3. დაბეჭდე name და position.
// 4. დაბეჭდე otherInfo.
// 5. შექმენი ახალი ობიექტი updatedEmployee, რომელშიც Spread Operator-ის გამოყენებით გადაიტან otherInfo-ს ყველა property-ს და დაამატებ ახალ property-ს department: "IT".

const employee = {
    name: "Goga",
    age: 22,
    position: "Developer",
    salary: 3000,
    city: "Tbilisi",
    experience: 3
}

let {name, position, ...otherInfo} = employee

console.log(name, position)
console.log(otherInfo)

let updatedEmployee = {...otherInfo, department: "IT"}

console.log(updatedEmployee)