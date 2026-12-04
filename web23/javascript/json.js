//? JSON


let employee={
    "empId":101,
    "empName":"Bhuvan",
    "empAge": 23,
    "empAdress":"Mysore",
    "empDesignation":"Devoloper"
}
console.log(employee)

//? converting object into Json
let jsonobj = JSON.stringify(employee)
console.log(jsonobj)

//? converting json into object 
let regularobj = JSON.parse(jsonobj)
console.log(regularobj)