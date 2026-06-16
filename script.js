const usersDiv = document.querySelector("#users");

fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {

        data.forEach(user => {

            const userCard = document.createElement("div");

            userCard.classList.add("user-card");

            userCard.innerHTML = `
                <h3>${user.name}</h3>
                <p>${user.email}</p>
            `;

            usersDiv.appendChild(userCard);

        });

    })
    .catch(error => {
        console.log(error);
    });