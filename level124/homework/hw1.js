// 1)შექმენით კლასი Airplane.

// Properties:
// - brand
// - model
// - productionYear
// - #fuel — საწყისი მნიშვნელობა 500.
// - #ticketPrice
// Getter / Setter:
// - Getter და Setter fuel.
// - Getter და Setter ticketPrice.
// - საწვავი უნდა იყოს 0-დან 1000-მდე.
// - ბილეთის ფასი უნდა იყოს 0-ზე მეტი.
// Methods:

// 1. fly(kilometers)
// - შეამოწმოს, არის თუ არა მანძილი დადებითი.
// - ყოველ 100 კილომეტრზე დაიხარჯოს 40 ლიტრი საწვავი.
// - თუ საწვავი საკმარისი არ არის, ფრენა არ შესრულდეს.
// - წარმატების შემთხვევაში შეამციროს საწვავი.
// 2. refuel(amount)
// - შეამოწმოს საწვავის რაოდენობა.
// - არ დაუშვას ავზში 1000 ლიტრზე მეტი საწვავი.
// - თუ საწვავი აღარ ეტევა, გამოიტანოს შესაბამისი შეტყობინება.
// 3. calculateFlightCost(passengers)
// - გამოთვალოს ფრენის სრული ღირებულება.
// - გაითვალისწინოს მგზავრების რაოდენობა და ბილეთის ფასი.
// - თუ თვითმფრინავი 10 წელზე ძველია, საბოლოო შემოსავალს დააკლოს 10%.
// 4. showInfo()
// - გამოიტანოს თვითმფრინავის სრული ინფორმაცია.
// შექმენით კლასი CargoAirplane, რომელიც მემკვიდრეობით მიიღებს Airplane კლასს.

// დამატებითი Properties:
// - cargoCapacity
// - #currentCargo — საწყისი მნიშვნელობა 0.
// Getter / Setter:
// - Getter და Setter currentCargo.
// - ტვირთის რაოდენობა არ უნდა აღემატებოდეს cargoCapacity-ს.
// დამატებითი Methods:

// 1. loadCargo(weight)
// - შეამოწმოს ტვირთის წონა.
// - არ დაუშვას მაქსიმალურ ტევადობაზე მეტი ტვირთის დამატება.
// 2. unloadCargo(weight)
// - შეამციროს არსებული ტვირთის რაოდენობა.
// - არ დაუშვას იმაზე მეტი ტვირთის ჩამოტვირთვა, ვიდრე თვითმფრინავშია.
// 3. calculateCargoIncome(pricePerKg)
// - გამოთვალოს ტვირთის გადაზიდვით მიღებული შემოსავალი.


class Airplane {
    #fuel = 500
    #ticketPrice

    constructor(brand, model, productionYear) {
        this.brand = brand
        this.model = model
        this.productionYear = productionYear
    }

    get fuel() {
        return this.#fuel
    }

    set fuel(newFuel) {
        if(newFuel >= 0 && newFuel <= 1000) {
            this.#fuel = newFuel
        }
    }

    get ticketPrice() {
        return this.#ticketPrice
    }

    set ticketPrice(newPrice) {
        if(newPrice > 0) {
            this.#ticketPrice = newPrice
        }
    }

    fly(kilometers) {
        if(kilometers <= 0) {
            console.log("Invalid distance")
            return
        }

        let neededFuel = (kilometers / 100) * 40

        if(this.#fuel < neededFuel) {
            console.log("Not enough fuel")
            return
        }

        this.#fuel -= neededFuel
        console.log("Flight successful")
        console.log("Remaining fuel:", this.#fuel)
    }

    refuel(amount) {
        if(amount <= 0) {
            console.log("Invalid fuel amount")
            return
        }

        if(this.#fuel + amount > 1000) {
            console.log("Fuel tank capacity exceeded")
            return
        }

        this.#fuel += amount
        console.log("Refueled successfully")
        console.log("Current fuel:", this.#fuel)
    }

    calculateFlightCost(passengers) {
        let total = passengers * this.#ticketPrice
        let currentYear = new Date().getFullYear()

        if(currentYear - this.productionYear > 10) {
            total = total - (total * 10 / 100)
        }

        return total
    }

    showInfo() {
        console.log("Brand:", this.brand)
        console.log("Model:", this.model)
        console.log("Production Year:", this.productionYear)
        console.log("Fuel:", this.#fuel)
        console.log("Ticket Price:", this.#ticketPrice)
    }
}

class CargoAirplane extends Airplane {
    #currentCargo = 0

    constructor(brand, model, productionYear, cargoCapacity) {
        super(brand, model, productionYear)
        this.cargoCapacity = cargoCapacity
    }

    get currentCargo() {
        return this.#currentCargo
    }

    set currentCargo(newCargo) {
        if(newCargo >= 0 && newCargo <= this.cargoCapacity) {
            this.#currentCargo = newCargo
        }
    }

    loadCargo(weight) {
        if(weight <= 0) {
            console.log("Invalid cargo weight")
            return
        }

        if(this.#currentCargo + weight > this.cargoCapacity) {
            console.log("Cargo capacity exceeded")
            return
        }

        this.#currentCargo += weight
        console.log("Cargo loaded successfully")
        console.log("Current cargo:", this.#currentCargo)
    }

    unloadCargo(weight) {
        if(weight <= 0) {
            console.log("Invalid weight")
            return
        }

        if(weight > this.#currentCargo) {
            console.log("Not enough cargo")
            return
        }

        this.#currentCargo -= weight
        console.log("Cargo unloaded successfully")
        console.log("Current cargo:", this.#currentCargo)
    }

    calculateCargoIncome(pricePerKg) {
        if(pricePerKg <= 0) {
            console.log("Invalid price")
            return
        }

        return this.#currentCargo * pricePerKg
    }
}

let airplane = new Airplane("Boeing", "747", 2010)

airplane.ticketPrice = 200
airplane.showInfo()
airplane.fly(500)
airplane.refuel(200)
console.log(airplane.calculateFlightCost(5))

let cargoPlane = new CargoAirplane("Airbus", "A330", 2020, 10000)

cargoPlane.loadCargo(5000)
cargoPlane.unloadCargo(1000)
console.log(cargoPlane.currentCargo)
console.log(cargoPlane.calculateCargoIncome(5))
