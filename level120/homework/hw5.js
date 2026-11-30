// 5)const user = {
//     name: "Goga",
//     age: 22,
//     city: "Tbilisi",
//     profession: "Developer",
//     experience: 3,
//     salary: 2500
// };


// 1. დესტრუქტურიზაციის გამოყენებით ცალკე ცვლადებში შეინახე name და age.
// 2. დანარჩენი თვისებები შეინახე Rest-ის გამოყენებით.
// 3. შექმენი ახალი ობიექტი Spread-ის გამოყენებით, რომელშიც ყველა ძველი ინფორმაცია იქნება, მაგრამ salary იქნება 3500.
// 4. ახალ ობიექტს დაამატე isEmployed: true.


const user = {
    name: "Goga",
    age: 22,
    city: "Tbilisi",
    profession: "Developer",
    experience: 3,
    salary: 2500
}

let { name, age, ...rest } = user

let newUser = {
    ...user,
    salary: 3500,
    isEmployed: true
}

console.log(name)
console.log(age)
console.log(rest)
console.log(newUser)