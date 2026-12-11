let myform = document.querySelector('form')
console.log(myform)

myform.addEventListener('submit', (e) => {
    e.preventDefault()
    console.log("Form submitted")

    let input = document.querySelectorAll('input')
    
    let userDetails = {}

    input.forEach((data) => {
        userDetails[data.name] = data.value
    })

    localStorage.setItem('formdata', JSON.stringify(userDetails))

    document.getElementById('display-user').innerText ="usrename:"+ userDetails.user
    document.getElementById('display-email').innerText = "Email:"+userDetails.email
    document.getElementById('display-password').innerText = "Password:"+userDetails.password
    document.getElementById('display-age').innerText ="Age" +userDetails.age
    document.getElementById('display-phnum').innerText = "phnum:"+userDetails.phnum

    window.alert("User details submitted successfully")
})