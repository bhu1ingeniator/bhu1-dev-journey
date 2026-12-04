
async function getGithubUsers() {

    // STEP 1: Fetch API data
    let res = await fetch("https://api.github.com/users");
    console.log(res);

    // STEP 2: Convert response into JSON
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
        console.log(aside);
        section.appendChild(aside);

        // Create heading
        let h3 = document.createElement("h3");
         console.log(h3);
        h3.innerText = user.login;

        // Create image
        let img = document.createElement("img");
        console.log(img);
        img.src = user.avatar_url;

        // Create paragraph
        let p = document.createElement("p");
        console.log(p);
        p.innerText = "User ID: " + user.id;

        // Create button
        let button = document.createElement("button");
        console.log(button);
        button.innerText = "View Profile";

        // // Open GitHub profile when clicked
        // button.addEventListener("click", () => {

        //     window.open(user.html_url, "_blank");

        // });

        // Append all elements
        aside.append(h3, img, p, button);

    });

}
// Function calling
getGithubUsers();
