const params = new URLSearchParams(window.location.search);

const id = params.get("id");

async function loadStudent() {

    const response = await fetch(`${API_URL}/${id}`);

    const student = await response.json();

    document.getElementById("full_name").value = student.full_name;
    document.getElementById("email").value = student.email;
    document.getElementById("phone").value = student.phone;
    document.getElementById("gender").value = student.gender;
    document.getElementById("course").value = student.course;
    document.getElementById("year").value = student.year;
    document.getElementById("address").value = student.address;

}

loadStudent();

document.getElementById("editForm").addEventListener("submit", async (e) => {

    e.preventDefault();

    const student = {

        full_name: document.getElementById("full_name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        gender: document.getElementById("gender").value,
        course: document.getElementById("course").value,
        year: document.getElementById("year").value,
        address: document.getElementById("address").value

    };

    const response = await fetch(`${API_URL}/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(student)

    });

    const data = await response.json();

    alert(data.message);

    window.location.href = "students.html";

});