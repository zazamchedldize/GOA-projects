// 3)const scores = [95, 88, 76, 92, 65, 100, 81];


// 1. დესტრუქტურიზაციის გამოყენებით შეინახე პირველი ორი ქულა ცალკე ცვლადებში.
// 2. დანარჩენი ქულები შეინახე ...rest-ის გამოყენებით.
// 3. შექმენი ახალი მასივი, რომელშიც Spread-ის გამოყენებით გადაიტან პირველ ორ ქულას და დაამატებ 10-ს.
// 4. ახალ მასივში დაამატე Rest-ით მიღებული ყველა ქულა.
// 5. გამოთვალე ახალი მასივის ჯამი.


const scores = [95, 88, 76, 92, 65, 100, 81]

let [score1, score2, ...rest] = scores

let newScores = [score1, score2, 10]

newScores = [...newScores, ...rest]

let sum = 0

for (let score of newScores) {
    sum += score
}

console.log(score1)
console.log(score2)
console.log(rest)
console.log(newScores)
console.log(sum)