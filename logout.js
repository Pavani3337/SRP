document
.getElementById("logoutBtn")
.addEventListener("click",()=>{

localStorage.removeItem("token");

localStorage.removeItem("student");

window.location.href="login.html";

});