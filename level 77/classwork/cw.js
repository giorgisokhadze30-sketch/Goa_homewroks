// 1) დაწერე function expression, რომელიც მიიღებს პროდუქტის რაოდენობასა და მის ფასს და დააბრუნებს საბოლოო ღირებულებას.

const total = function(quantity, price){
    return quantity * price
}

console.log(total(2,7))

// 2) დაწერე function expression, რომელიც მიიღებს პროდუქტის ამჟამინდელ ფასს და პროცენტს. შენი დავალებაა
//  დააბრუნო ფასდაკლების შემდეგ რა ფასი ექნება პროდუქტს..

const discount = function(price, procent){
    let procent = (price * procent) / 100
    return price - procent
}
console.log(100, 10)



// 3) შექმენი მთავარი ფუნქცია greeting, რომელიც მიიღებს firstName და lastName 
// არგუმენტებს და დააბრუნებს მისალმებას.შენი დავალებაა დაწერო upperCase(word) ფუნქცია,
//  რომელიც დაბრუნებულ პასუხს აიყვანს upeercase-ში.

function greeting(firsName, lastname){
    return `hello {firstName} {lastname}` 
}


console.log("Giorgi","Sokhadze")