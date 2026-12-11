//?Datatype 

//!primitive datatypes

string
let str="kumar"
console.log(str)
console.log(typeof str)

let str1='mani'
console.log(str1)

let str2=`Raam`
console.log(str2)

//!Number
let n=10
console.log(n)

let n1=10.66
console.log(n1)

let n2=10.88888882
console.log(n2)

//!Boolean

let b=true
console.log(b)

let b1=false
console.log(b1)
console.log(typeof b1)

//!undefined

let a;
console.log(a)
console.log(typeof a)

//!Null

let a1=null
console.log(a)
console.log(typeof a)

//!BigInt

let n4=10n
console.log(n)

let n3=9007199254740991n
console.log(n3)
console.log(typeof n3)

//!Symbol


//?Non primitive datatype

//!object

let studentDetails={
    stdid:1011,
    stdname:"kumar",
    stdage:20,
    stdAddress:"Mysore"
}
console.log(studentDetails)
console.log(studentDetails.stdid)
console.log(studentDetails.stdname)
console.log(typeof studentDetails)


//!Array
let arr=[10,20,30,40,50]
console.log(arr)
console.log(arr[0])
console.log(arr[1])
console.log(arr[2])
console.log(arr[3])

console.log(Array.isArray(arr))

let arr1=[10,10.99,undefined,null,25n,'ashith','ullas']
console.log(arr1)

//!Function

function wish(){
    console.log("Welcome to JavaScript")
}
wish()

console.log(typeof wish)