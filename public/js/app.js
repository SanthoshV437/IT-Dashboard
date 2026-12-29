console.log("Service Desk Loaded");

alert("JavaScript Loaded!");

document.addEventListener("DOMContentLoaded", () => {

    const ticketBtn = document.querySelector(".primary-btn");

    if (ticketBtn) {
        ticketBtn.addEventListener("click", () => {
            alert("Opening Create Ticket Page");
        });
    }

    const loginForm = document.getElementById("loginForm");
    const message = document.getElementById("message");

    if (loginForm) {
        loginForm.addEventListener("submit", (event) => {
            event.preventDefault();

            if (message) {
                message.textContent = "Button Clicked!";
            }
        });
    }

});