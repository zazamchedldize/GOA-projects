// 2)const students = ["Goga", "Nika", "Ana", "Luka", "Mariam", "Gio"];


// პირობები:
// 1. დესტრუქტურიზაციის გამოყენებით პირველ ცვლადში შეინახე პირველი მოსწავლის სახელი.
// 2. მეორე ცვლადში შეინახე მეორე მოსწავლის სახელი.
// 3. დანარჩენი ყველა მოსწავლის სახელი შეინახე ...otherStudents ცვლადში.
// 4. დაბეჭდე სამივე შედეგი.
// 5. otherStudents სიაში დაამატე ახალი მოსწავლე "Saba" Spread Operator-ის გამოყენებით.

const students = ["Goga", "Nika", "Ana", "Luka", "Mariam", "Gio"]

let [first, second, ...otherStudents] = students

console.log(first, second, otherStudents)

let newStudents = [...otherStudents, "Saba"]

console.log(newStudents)