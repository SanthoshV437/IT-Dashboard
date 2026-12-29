const form = document.querySelector('form'); // Adjust selector to your form ID/class

form.addEventListener('submit', async (e) => {
    e.preventDefault(); // Prevents page reload

    const userData = {
        name: form.name.value,
        email: form.email.value,
        password: form.password.value
    };

    try {
        const response = await fetch('http://localhost:5000/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });

        const result = await response.json();
        if (response.ok) {
            alert("Success: " + result.message);
        } else {
            alert("Error: " + result.error);
        }
    } catch (err) {
        console.error("Fetch error:", err);
    }
});