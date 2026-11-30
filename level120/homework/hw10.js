// 11)const character = {
//     name: "Shadow",
//     level: 10,
//     health: 100,
//     energy: 80,
//     weapons: ["Sword", "Bow", "Dagger"],
//     skills: ["Attack", "Defense", "Stealth"],
//     country: "Georgia"
// };


// შეასრულე:
// 1. ობიექტის დესტრუქტურიზაციით შეინახე name, level და weapons.
// 2. დანარჩენი თვისებები შეინახე Rest-ის გამოყენებით.
// 3. იარაღების მასივიდან პირველი იარაღი შეინახე mainWeapon-ში, დანარჩენი კი Rest-ში.
// 4. უნარების მასივიდან პირველი ორი უნარი შეინახე ცალკე ცვლადებში, დანარჩენი კი Rest-ში.
// 5. Spread-ის გამოყენებით შექმენი ახალი იარაღების მასივი და დაამატე "Magic Staff".
// 6. Spread-ის გამოყენებით შექმენი ახალი უნარების მასივი და დაამატე "Healing".
// 7. შექმენი ახალი პერსონაჟის ობიექტი Spread-ის გამოყენებით.
// 8. ახალი პერსონაჟის დონე გაზარდე 15-მდე, ჯანმრთელობა შეცვალე 150-ით და ენერგია 100-ით

const character = {
    name: "Shadow",
    level: 10,
    health: 100,
    energy: 80,
    weapons: ["Sword", "Bow", "Dagger"],
    skills: ["Attack", "Defense", "Stealth"],
    country: "Georgia"
}

let { name, level, weapons, skills, ...rest } = character

let [mainWeapon, ...otherWeapons] = weapons

let [skill1, skill2, ...otherSkills] = skills

let newWeapons = [...weapons, "Magic Staff"]

let newSkills = [...skills, "Healing"]

let newCharacter = {
    ...character,
    weapons: newWeapons,
    skills: newSkills,
    level: 15,
    health: 150,
    energy: 100
}

console.log(name)
console.log(level)
console.log(rest)
console.log(mainWeapon)
console.log(otherWeapons)
console.log(skill1)
console.log(skill2)
console.log(otherSkills)
console.log(newWeapons)
console.log(newSkills)
console.log(newCharacter)