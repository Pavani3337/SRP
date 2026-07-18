const student = JSON.parse(localStorage.getItem("student"));

if (!student) {
    window.location.href = "login.html";
}

document.getElementById("welcome").textContent =
`Welcome, ${student.full_name}`;

async function loadStats() {

    try {

        const response = await fetch(`${API_URL}/all`);

        const students = await response.json();

        document.getElementById("totalStudents").textContent = students.length;

    } catch (error) {

        console.log(error);

    }

}

loadStats();