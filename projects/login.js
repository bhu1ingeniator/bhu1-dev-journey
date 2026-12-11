let myForm = document.querySelector('form')
console.log(myForm)

myForm.addEventListener('submit',(e)=>{
    e.preventDefault()
    console.log("form Submitted")

    let email = document.querySelectorAll('input')[0].value
    let password = document.querySelectorAll('input')[1].value

    console.log(email)
    console.log(password)

    let storeData = JSON.parse(localStorage.getItem('formData'))
    console.log(storeData)

    if(storeData){
        if(email===storeData.Email && password===storeData.password){
            window.alert("Login Successfull")
            window.location.href="./HomePage.html"
        }else{

            window.alert("Invalid User Details")
            }
        }
})