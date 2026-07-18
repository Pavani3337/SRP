const form = document.getElementById("registerForm");

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const student = {

        full_name: form.full_name.value,
        email: form.email.value,
        password: form.password.value,
        phone: form.phone.value,
        gender: form.gender.value,
        course: form.course.value,
        year: form.year.value,
        address: form.address.value

    };

    try {

        const response = await fetch(`${API_URL}/register`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(student)

        });

        const data = await response.json();

        alert(data.message);

        form.reset();

    } catch (error) {

        alert("Registration Failed");

        console.error(error);

    }

});