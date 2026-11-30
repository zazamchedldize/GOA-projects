// 1)შექმენი ფუნქცია calculateScores(), რომელსაც ექნება შემდეგი პარამეტრები:
//   studentName — მოსწავლის სახელი.
//   subject — საგანი.
//   ...scores — მოსწავლის ყველა მიღებული ქულა.

// პირობები:
// 1. ფუნქციამ უნდა დაითვალოს ქულების ჯამი.
// 2. გამოთვალოს ქულების საშუალო არითმეტიკული.
// 3. თუ საშუალო ქულა 90 ან მეტია, დააბრუნოს "Excellent".
// 4. თუ საშუალო ქულა 70 ან მეტია, დააბრუნოს "Good".
// 5. სხვა შემთხვევაში დააბრუნოს "Needs Improvement".

// გამოიყენეთ for of ლუპი და resttt ოპპერატორიი.

// გამოიძახეთ ფუნქცია სამჯერ სხვადასხვა არგუმენტებით და ნახე კონსოლი

function calculateScores(studentName, subject, ...scores) {
    let sum = 0

    for (let score of scores) {
        sum += score
    }

    let average = sum / scores.length

    if (average >= 90) {
        return "Excellent"
    } else if (average >= 70) {
        return "Good"
    } else {
        return "Needs Improvement"
    }
}

console.log(calculateScores("zaza", "math", 95, 90, 100))
console.log(calculateScores("giorgi", "physics", 75, 80, 85))
console.log(calculateScores("nika", "chemistry", 50, 60, 65))