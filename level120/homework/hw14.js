// 15)შექმენი კლასი Superhero, რომელსაც ექნება:
// - name
// - realName
// - age
// - power
// - city
// შექმენი 3 სუპერგმირის ობიექტი.

class Superhero {
    constructor(name, realName, age, power, city) {
        this.name = name
        this.realName = realName
        this.age = age
        this.power = power
        this.city = city
    }
}

let superhero1 = new Superhero("Iron Man", "Tony Stark", 48, "Technology", "New York")
let superhero2 = new Superhero("Thor", "Thor Odinson", 1500, "Thunder", "Asgard")
let superhero3 = new Superhero("Scarlet Witch", "Wanda Maximoff", 29, "Chaos Magic", "Sokovia")

console.log(superhero1)
console.log(superhero2)
console.log(superhero3)