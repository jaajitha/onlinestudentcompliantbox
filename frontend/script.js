// LOGIN
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.signInWithEmailAndPassword(email, password)
    .then(() => window.location.href = "dashboard.html")
    .catch(err => alert(err.message));
}

// SIGNUP
function signup() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.createUserWithEmailAndPassword(email, password)
    .then(() => alert("Account created! You can now login."))
    .catch(err => alert(err.message));
}

// LOGOUT
function logout() {
  auth.signOut().then(() => {
    window.location.href = "index.html";
  });
}

// SUBMIT COMPLAINT (To Backend Later)
const form = document.getElementById("complaintForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = firebase.auth().currentUser;
    if (!user) return alert("Login first");

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    data.is_anonymous = formData.get("is_anonymous") === "on";
    data.student_id = user.email;

    console.log("Form data ready for backend:", data);
    alert("Complaint submitted (offline preview). Backend integration coming soon!");
    form.reset();
  });
}
