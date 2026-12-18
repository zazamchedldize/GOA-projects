// 2)შექმენით კლასი HotelRoom.

// Properties:
// - roomNumber
// - roomType
// - floor
// - #pricePerNight
// - #isBooked — საწყისი მნიშვნელობა false.
// Getter / Setter:
// - Getter და Setter pricePerNight.
// - Getter და Setter isBooked.
// - ფასი უნდა იყოს 0-ზე მეტი.
// - isBooked უნდა იღებდეს მხოლოდ true ან false მნიშვნელობას.
// Methods:

// 1. bookRoom(nights)
// - შეამოწმოს ღამეების რაოდენობა.
// - თუ ნომერი უკვე დაჯავშნილია, დაჯავშნა არ შესრულდეს.
// - წარმატებული დაჯავშნის შემთხვევაში შეცვალოს isBooked.
// - გამოითვალოს ჯავშნის სრული ღირებულება.
// 2. cancelBooking()
// - თუ ნომერი დაჯავშნილი არ არის, გამოიტანოს შეტყობინება.
// - წინააღმდეგ შემთხვევაში გააუქმოს ჯავშანი.
// 3. calculateDiscount(nights)
// - თუ მომხმარებელი 5 ან მეტ ღამეს რჩება, ფასს დააკლოს 10%.
// - თუ 10 ან მეტ ღამეს რჩება, ფასს დააკლოს 20%.
// - დააბრუნოს საბოლოო თანხა.
// 4. showInfo()
// - გამოიტანოს ნომრის სრული ინფორმაცია.
// შექმენით კლასი LuxuryRoom, რომელიც მემკვიდრეობით მიიღებს HotelRoom კლასს.

// დამატებითი Properties:
// - hasJacuzzi
// - hasBalcony
// - #serviceFee — საწყისი მნიშვნელობა 50.
// Getter / Setter:
// - Getter და Setter serviceFee.
// - მომსახურების საფასური არ უნდა იყოს უარყოფითი.
// დამატებითი Methods:

// 1. addLuxuryService(serviceName, price)
// - მიიღოს მომსახურების სახელი და ფასი.
// - დაამატოს მომსახურების ღირებულება.
// 2. calculateTotalPrice(nights)
// - დაითვალოს ღამეების ღირებულება.
// - გაითვალისწინოს მომსახურების საფასური.
// - გამოიყენოს ფასდაკლების წესები.
// 3. showLuxuryInfo()
// - გამოიტანოს სრული ინფორმაცია ნომრისა და დამატებითი მომსახურებების შესახებ.
// შესამოწმებელი მოქმედებები:

// შექმენით 3 ჩვეულებრივი ნომერი და 2 Luxury ნომერი. შეამოწმეთ დაჯავშნა, ჯავშნის გაუქმება, ფასდაკლება, დამატებითი მომსახურებების დამატება და საბოლოო თანხის გამოთვლა.


class HotelRoom {
    #pricePerNight
    #isBooked = false

    constructor(roomNumber, roomType, floor) {
        this.roomNumber = roomNumber
        this.roomType = roomType
        this.floor = floor
    }

    get pricePerNight() {
        return this.#pricePerNight
    }

    set pricePerNight(newPrice) {
        if(newPrice > 0) {
            this.#pricePerNight = newPrice
        }
    }

    get isBooked() {
        return this.#isBooked
    }

    set isBooked(falseTrue) {
        if(typeof falseTrue === "boolean") {
            this.#isBooked = falseTrue
        }
    }

    bookRoom(nights) {
        if(typeof nights !== "number" || nights <= 0) {
            console.log("Invalid nights")
        } else if(this.#isBooked === true) {
            console.log("Room is already booked")
        } else {
            console.log(`Booked for ${nights} nights`)
            this.#isBooked = true
            return this.calculateDiscount(nights)
        }
    }

    cancelBooking() {
        if(this.#isBooked === true) {
            this.#isBooked = false
            console.log("Booking cancelled")
        } else {
            console.log("Room is not booked")
        }
    }

    calculateDiscount(nights) {
        let totalPrice = this.#pricePerNight * nights

        if(nights >= 10) {
            totalPrice -= totalPrice * 0.2
        } else if(nights >= 5) {
            totalPrice -= totalPrice * 0.1
        }

        return totalPrice
    }

    showInfo() {
        console.log(this.roomNumber, this.roomType, this.floor, this.isBooked, this.pricePerNight)
    }
}

class LuxuryRoom extends HotelRoom {
    #serviceFee = 50

    constructor(roomNumber, roomType, floor, hasJacuzzi, hasBalcony) {
        super(roomNumber, roomType, floor)
        this.hasJacuzzi = hasJacuzzi
        this.hasBalcony = hasBalcony
        this.services = []
        this.prices = []
    }

    get serviceFee() {
        return this.#serviceFee
    }

    set serviceFee(newFee) {
        if(newFee >= 0) {
            this.#serviceFee = newFee
        } else {
            console.log("Service fee is negative")
        }
    }

    addLuxuryService(serviceName, price) {
        if(serviceName && price > 0) {
            this.services.push(`${serviceName}: ${price}`)
            this.prices.push(price)
        } else {
            console.log("Invalid service")
        }
    }

    calculateTotalPrice(nights) {
        if(typeof nights !== "number" || nights <= 0) {
            console.log("Invalid nights")
            return
        }

        let totalPrice = this.calculateDiscount(nights)

        totalPrice += this.serviceFee

        for(let price of this.prices) {
            totalPrice += price
        }

        return totalPrice
    }

    showLuxuryInfo() {
        this.showInfo()
        console.log("Jacuzzi:", this.hasJacuzzi)
        console.log("Balcony:", this.hasBalcony)
        console.log("Service Fee:", this.serviceFee)
        console.log("Services:", this.services)
    }
}

let room1 = new HotelRoom(101, "Standard", 1)
room1.pricePerNight = 100

let room2 = new HotelRoom(102, "Standard", 1)
room2.pricePerNight = 120

let room3 = new HotelRoom(201, "Deluxe", 2)
room3.pricePerNight = 150

let luxury1 = new LuxuryRoom(301, "Luxury", 3, true, true)
luxury1.pricePerNight = 300

let luxury2 = new LuxuryRoom(302, "Luxury", 3, true, false)
luxury2.pricePerNight = 250

console.log(room1.bookRoom(3))
console.log(luxury1.bookRoom(7))
room1.cancelBooking()
console.log(room2.calculateDiscount(5))
console.log(room3.calculateDiscount(10))
luxury1.addLuxuryService("Spa", 100)
luxury1.addLuxuryService("Breakfast", 50)
luxury2.addLuxuryService("Pool", 80)
console.log(luxury1.calculateTotalPrice(10))
console.log(luxury2.calculateTotalPrice(5))
room1.showInfo()
luxury1.showLuxuryInfo()
luxury2.showLuxuryInfo()
