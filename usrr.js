let userinfo = document.getElementById("userinfo");
let userData = document.getElementById("user");
let links = document.querySelector(".btnlogreg");
if (localStorage.getItem("Firstname")) {
  links.remove()
  userinfo.style.display = "flex";
//   userData.innerHTML = localStorage.getItem("Firstname");
  userData.innerText = `Welcome, ${localStorage.getItem("Firstname")}`;
}
// ...............................................................
let logOutBtn = document.getElementById("logoutBtn");
logOutBtn.addEventListener("click", function () {
  localStorage.clear();
  setTimeout(() => {
    window.location = "registar.html"
  }, 1500);
});