async function loadStudents(){

const response =
await fetch(`${API_URL}/all`);

const students =
await response.json();

const tbody =
document.querySelector("tbody");

tbody.innerHTML="";

students.forEach(student=>{

tbody.innerHTML+=`

<tr>

<td>${student.id}</td>

<td>${student.full_name}</td>

<td>${student.email}</td>

<td>${student.phone}</td>

<td>${student.course}</td>

<td>${student.year}</td>

<td>

<button onclick="editStudent(${student.id})">

Edit

</button>

<button onclick="deleteStudent(${student.id})">

Delete

</button>

</td>

</tr>

`;

});

}

loadStudents();

function editStudent(id){

window.location.href=
`editStudent.html?id=${id}`;

}

async function deleteStudent(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    const response = await fetch(`${API_URL}/${id}`, {

        method: "DELETE"

    });

    const data = await response.json();

    alert(data.message);

    loadStudents();

}





function searchStudents(){

    const input =
    document.getElementById("searchInput").value.toLowerCase();

    const rows =
    document.querySelectorAll("#studentTable tbody tr");

    rows.forEach(row=>{

        const name =
        row.cells[1].textContent.toLowerCase();

        const email =
        row.cells[2].textContent.toLowerCase();

        if(
            name.includes(input) ||
            email.includes(input)
        ){

            row.style.display="";

        }else{

            row.style.display="none";

        }

    });

}