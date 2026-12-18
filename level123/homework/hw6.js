class Car{
  #price
  #fuel = 50
  constructor(brand , model , year, price){
    this.brand = brand
    this.model = model
    this.year = year
    this.#price = price
  }
  
  get price(){
    return this.#price
  }

  set price(value){
    if(value > 0){
      this.#price = value
    }else{
      console.log("price must be positive")
    }
  }

  get fuel(){
    return this.#fuel
  }

  set fuel(value){
    if(value >= 0 && value <= 100){
      this.#fuel = value
    }else{
      console.log("fuel unda iyos 0 dan 100 mde")
    }
  }

  drive(kilometers){
    if(kilometers <= 0){
      console.log("mandzili unda iyos 0 ze meti")
      return 
    }

    let fuelneed = kilometers / 10 * 2

    if(this.#fuel < fuelneed){
      console.log("sakmarisi sawvavi ar gaq")
      return
    }

    this.#fuel -= fuelneed

    console.log("gaiare " + kilometers + " km")
    console.log("sawvavis darchenili odenoba : " + this.#fuel)
  }


  refuel(amount){
    if(amount <= 0){
      return "amount be positive"
    }

    if(this.#fuel + amount > 100){
      return "much fuel"
    }

    this.#fuel += amount
    
    console.log("avzi sheivso | Fuel Level: " + this.#fuel) 
  }


  sellCar(){
    let price = this.price
    
    if(2026 - this.year > 5){
      price -= price * 0.15
    }

    if(this.#fuel < 10){
      price -= price * 0.05
    }

    return price
  }

  showInfo(){
    console.log({
      brand : this.brand,
      model : this.model,
      year : this.year,
      price : this.sellCar(),
      fuel : this.#fuel
    })
  }
}

let car1 = new Car("bmw" , "m5" , 2025 , 15000)

car1.price = 45000
car1.fuel = 100
car1.drive(500)
car1.refuel(-35)
car1.sellCar()
car1.showInfo()