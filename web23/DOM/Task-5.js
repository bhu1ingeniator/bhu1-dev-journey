
async function getUsers() {

    // STEP 1: Fetch API data
    let res = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    console.log(res);

    // STEP 2: Convert into JSON
    let usersData = await res.json();

    console.log(usersData);

    // STEP 3: Create section
    let section = document.createElement("section");

    document.body.appendChild(section);

    // STEP 4: Loop through users
    usersData.map((user) => {

        console.log(user);

        // Create aside
        let aside = document.createElement("aside");

        section.appendChild(aside);

        // Create heading
        let h3 = document.createElement("h3");

        h3.innerText = user.name;

        // Create username
        let username = document.createElement("p");

        username.innerText = "Username: " + user.username;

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

        button.innerText = "Contact User";

        button.addEventListener("click", () => {

            window.location.href = "mailto:" + user.email;

        });

        // Append all elements
        aside.append(
            h3,
            username,
            email,
            phone,
            city,
            button
        );

    });

}

// Function calling
getUsers();
