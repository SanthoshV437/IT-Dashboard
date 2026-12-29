const form = document.querySelector("#loginForm");

form.addEventListener("submit", (event) => {

    event.preventDefault();


    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value.trim();

    const message = document.getElementById("message");


    if(email === "" || password === "") {

        message.style.color = "red";
        message.innerHTML = "Please enter email and password ❌";

        return;

    }


    if(email === "admin@gmail.com" && password === "12345") {


        message.style.color = "green";
        message.innerHTML = "Login Successful ✅";


        setTimeout(() => {

            window.location.href = "dashboard.html";

        }, 1000);


    } 
    else {


        message.style.color = "red";
        message.innerHTML = "Invalid Email or Password ❌";


    }


});