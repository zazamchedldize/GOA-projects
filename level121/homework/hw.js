// 1)https://www.codewars.com/kata/5729fa716c7d26dc84000040/train/javascript
// function arrayLowerCase(arr) {
//     let newList = []

//     for (i in arr) {
//         if (typeof arr[i] === "string") {
//             newList.push(arr[i].toLowerCase())
//         } else {
//             newList.push(arr[i])
//         }
//     }

//     return newList
// }

// 2)https://www.codewars.com/kata/57cebe1dc6fdc20c57000ac9/train/javascript
// function findShort(s) {
//     let words = s.split(" ")

//     let shortest = words[0].length

//     for (i in words) {
//         if (words[i].length < shortest) {
//             shortest = words[i].length
//         }
//     }

//     return shortest
// }

// 3)https://www.codewars.com/kata/5834315e06f227a6ac000099/train/javascript
// function elimination(arr){
//   let newList = []
//   for(i in arr) {
//     if(newList.includes(arr[i])) {
//       return arr[i]
//     } else {
//       newList.push(arr[i])
//     }
//   } 
//   return null
// }

// 4)https://www.codewars.com/kata/5681cf0be812b41721000034/train/javascript
// function removeNoise(str) {
//     let noises = "%$&/#·@|º\\ª"
//     let newString = ""

//     for (i in str) {
//         if (!noises.includes(str[i])) {
//             newString += str[i]
//         }
//     }

//     return newString
// }

// 5)https://www.codewars.com/kata/54ff3102c1bad923760001f3/train/javascript
// function getCount(str) {
//   let vowels = "aeiou"
//   let count = 0
//   for(i in str) {
//     if(vowels.includes(str[i])) {
//       count++
//     }
//   }
//   return count
// }