import { auth } from "./firebase-init.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

let loginbtn = document.getElementById("loginBTN");

onAuthStateChanged(auth, (user) => {
    if (user) {
        if (loginbtn) {
            loginbtn.textContent = "hi cj!";
            loginbtn.onmouseenter = () => (loginbtn.textContent = "logout");
            loginbtn.onmouseleave = () => (loginbtn.textContent = "hi cj!");
            loginbtn.onclick = (e) => {
                e.preventDefault();
                signOut(auth).then(() => {
                    window.location.href = "/";
                });
            };
        }
        document.body.classList.add("admin-mode");
        console.log("User already signed in:", user.email);
    } else {
        if (loginbtn) {
            loginbtn.textContent = "login";
            loginbtn.onmouseenter = null;
            loginbtn.onmouseleave = null;
            loginbtn.onclick = null;
        }
        document.body.classList.remove("admin-mode");
        console.log("User is signed out.");
    }
});