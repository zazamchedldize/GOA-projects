// 4)onst players = ["Goga", "Nika", "Luka", "Gio", "Saba", "Davit"];


// 1. დესტრუქტურიზაციით შეინახე პირველი მოთამაშე captain ცვლადში.
// 2. მეორე მოთამაშე შეინახე viceCaptain ცვლადში.
// 3. დანარჩენი მოთამაშეები შეინახე Rest-ის გამოყენებით.
// 4. შექმენი ახალი მასივი, სადაც Spread-ის გამოყენებით გადაიტან ყველა მოთამაშეს და ბოლოში დაამატებ "Giorgi".
// 5. შექმენი კიდევ ერთი მასივი, სადაც პირველი მოთამაშე იქნება "New Captain", ხოლო დანარჩენი მოთამაშეები ძველი მასივიდან Spread-ის გამოყენებით გადაიტანე.

const players = ["Goga", "Nika", "Luka", "Gio", "Saba", "Davit"]

let [captain,viceCaptain,...rest] = players

let newList = [...players,]
newList.push("Giorgi")

let newList2 = ["New Captain", ...players.slice(1)]