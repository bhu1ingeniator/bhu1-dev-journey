
function generateID() {

    // Get input values
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let dept = document.getElementById("dept").value;
    let email = document.getElementById("email").value;
    let college = document.getElementById("college").value;

    let photo = document.getElementById("photo").files[0];

    // Check empty fields
    if (name === "" || roll === "" || dept === "" ||
        email === "" || college === "" || !photo) {

        alert("Please fill all details and upload a photo!");
        return;
    }

    // Display student details
    document.getElementById("displayName").innerText = name;
    document.getElementById("displayRoll").innerText = roll;
    document.getElementById("displayDept").innerText = dept;
    document.getElementById("displayEmail").innerText = email;
    document.getElementById("displayCollege").innerText = college;

    // Display uploaded photo
    let imageURL = URL.createObjectURL(photo);

    document.getElementById("displayPhoto").src = imageURL;

    // Display ID card
    document.getElementById("idCard").style.display = "block";

}
