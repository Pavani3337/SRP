const loggedInStudent = JSON.parse(localStorage.getItem("student"));

if (!loggedInStudent) {
    window.location.href = "login.html";
}

async function loadProfile() {

    try {

        const response = await fetch(`${API_URL}/${loggedInStudent.id}`);

        const student = await response.json();

        document.getElementById("name").textContent = student.full_name;
        document.getElementById("email").textContent = student.email;
        document.getElementById("phone").textContent = student.phone;
        document.getElementById("gender").textContent = student.gender;
        document.getElementById("course").textContent = student.course;
        document.getElementById("year").textContent = student.year;

    } catch (error) {

        console.error(error);

        alert("Unable to load profile.");

    }

}

loadProfile();