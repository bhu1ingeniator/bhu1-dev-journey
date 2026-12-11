let myForm = document.querySelector('form')
console.log(myForm)

myForm.onsubmit = (e) => {
    e.preventDefault()
    console.log("form submitted")

    let inputBox = document.querySelectorAll('input')
    console.log(inputBox)

    let userDetails={}
    inputBox.forEach((input)=>{
        // console.log(input.value)
        userDetails[input.name]=input.value
    })

    console.log(userDetails)

    localStorage.setItem('formData',JSON.stringify(userDetails))

    window.alert("user Register sucessfully")

    window.location.href="./login.html"
}