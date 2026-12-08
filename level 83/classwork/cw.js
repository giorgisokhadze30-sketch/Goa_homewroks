// 1) შექმენით ობიქეტი myInfo კუთვნილებებით name, surname, age, languages (Array მონაცემის ტიპის). ცალ-ცალკე 
// გამოიტანეთ თითოეული კუთვნილების მნიშვნელობა.

let myInfo = {
    name : "Giorgi",
    surname : "Sokhadze",
    age : 16 ,
    languages : "English" , 
}

console.log(myInfo.name)
console.log(myInfo.surname)
console.log(myInfo.age)
console.log(myInfo.languages)

// 2) შექმენით ობიექტი Java. გადაეცით კუთვნილებები yearOfRelease, developer, users. გამოიტანეთ თითოეული 
// მნიშვნელობა, შემდეგ მასში დაამატეთ ახალი კუთვნილება (თქვენი ფანტაზიით მოიფიქრეთ რას დაამატებთ) და ამოშალეთ users 
// კუთვნილება


let Java = {
    yearOfRelease : 1999 , 
    developer : "Lika" ,
    users : "28 million+"
}

console.log(Java.yearOfRelease)
console.log(Java.developer)
console.log(Java.users)

Java.secondDeveloper = "Nika"



delete Java.users
console.log(Java)