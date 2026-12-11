
async function getUsers() {

    // STEP 1: Fetch API data
    let res = await fetch("https://dummyjson.com/users");

    console.log(res);

    // STEP 2: Convert response into JSON
    let usersData = await res.json();

    console.log(usersData);

    // STEP 3: Create section
    let section = document.createElement("section");

    document.body.appendChild(section);

    // STEP 4: Loop through users
    usersData.users.map((user) => {

        console.log(user);

        // Create aside
        let aside = document.createElement("aside");

        section.appendChild(aside);

        // Create heading
        let h3 = document.createElement("h3");

        h3.innerText = user.firstName + " " + user.lastName;

        // Create image
        let img = document.createElement("img");

        img.src = user.image;

        // Create age
        let age = document.createElement("p");

        age.innerText = "Age: " + user.age;

        // Create gender
        let gender = document.createElement("p");

        gender.innerText = "Gender: " + user.gender;

        // Create email
        let email = document.createElement("p");

        email.innerText = "Email: " + user.email;

        // Create phone
        let phone = document.createElement("p");

        phone.innerText = "Phone: " + user.phone;

        // Create city
        let city = document.createElement("p");

        city.innerText = "City: " + user.address.city;

        // Create button
        let button = document.createElement("button");

        button.innerText = "View Details";
        
        

        button.addEventListener("click", () => {

            alert(
                "Name: " + user.firstName + " " + user.lastName +
                "\nEmail: " + user.email +
                "\nPhone: " + user.phone
            );

        });

        // Append all elements
        aside.append(
            h3,
            img,
            age,
            gender,
            email,
            phone,
            city,
            button
        );

    });

}

// Function calling
getUsers();
