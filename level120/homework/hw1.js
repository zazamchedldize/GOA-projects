// 1)დავალება 1 — რიცხვების ანალიზი

// შექმენი ფუნქცია analyzeNumbers, რომელსაც გადაეცემა ორი სავალდებულო პარამეტრი: name და ...numbers.

// ფუნქციამ უნდა:
// 1. გამოიტანოს მოსწავლის სახელი.
// 2. გამოთვალოს გადაცემული რიცხვების ჯამი.
// 3. იპოვოს ყველაზე დიდი რიცხვი.
// 4. იპოვოს ყველაზე პატარა რიცხვი.
// გამოიძახე ფუნქცია მინიმუმ 5 რიცხვით.

// შემდეგ შექმენი ახალი მასივი და Spread-ის გამოყენებით მასში გადაიტანე არსებული რიცხვები და დაამატე კიდევ 2 რიცხვი.

let sum = 0

function analyzeNumbers(name, ...numbers) {
    console.log(name)

    for(let number of numbers) {
        sum += number
    }

    console.log(sum)
    console.log(Math.max(...numbers))
    console.log(Math.min(...numbers))
}


analyzeNumbers("Zaza", 14,223,42,55,33,23)

let newList = [...numbers]
newList.push(23,33)