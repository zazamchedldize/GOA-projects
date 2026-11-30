// 8)const exam = {
//     student: "Nika",
//     subject: "JavaScript",
//     scores: [90, 85, 95, 80, 100],
//     teacher: "Goga",
//     status: "Completed"
// };


// შეასრულე:
// 1. ობიექტის დესტრუქტურიზაციით შეინახე student და scores.
// 2. დანარჩენი თვისებები შეინახე Rest-ის გამოყენებით.
// 3. მასივის დესტრუქტურიზაციით შეინახე პირველი ორი ქულა, დანარჩენი კი Rest-ში.
// 4. Spread-ის გამოყენებით შექმენი ახალი ქულების მასივი და დაამატე მასში 100.
// 5. Spread-ის გამოყენებით შექმენი ახალი ობიექტი, რომელშიც განახლებული ქულები იქნება.
// 6. შეცვალე status მნიშვნელობით "Excellent".

const exam = {
    student: "Nika",
    subject: "JavaScript",
    scores: [90, 85, 95, 80, 100],
    teacher: "Goga",
    status: "Completed"
}

let { student, scores, ...rest } = exam

let [score1, score2, ...otherScores] = scores

let newScores = [...scores, 100]

let newExam = {
    ...exam,
    scores: newScores,
    status: "Excellent"
}

console.log(student)
console.log(scores)
console.log(rest)
console.log(score1)
console.log(score2)
console.log(otherScores)
console.log(newScores)
console.log(newExam)