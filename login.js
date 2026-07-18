const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const student = {

        email: loginForm.email.value,

        password: loginForm.password.value

    };

    try{

        const response = await fetch(`${API_URL}/login`,{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(student)

        });

        const data = await response.json();

        if(response.ok){

            localStorage.setItem("token",data.token);

            localStorage.setItem(
                "student",
                JSON.stringify(data.student)
            );

            alert(data.message);

            window.location.href="dashboard.html";

        }else{

            alert(data.message);

        }

    }
    catch(error){

        alert("Login Failed");

        console.log(error);

    }

});