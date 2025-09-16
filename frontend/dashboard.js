// Check if user is authenticated
firebase.auth().onAuthStateChanged((user) => {
  if (!user) {
    alert("Please login first!");
    window.location.href = "index.html";
  } else {
    loadComplaints(user.email);
  }
});

// SUBMIT COMPLAINT TO FIRESTORE
document.getElementById("complaintForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const user = firebase.auth().currentUser;
  const form = e.target;
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  data.is_anonymous = formData.get("is_anonymous") === "on";
  data.student_id = user.email;
  data.status = "Submitted";
  data.timestamp = new Date();

  firebase.firestore().collection("complaints").add(data)
    .then(() => {
      alert("Complaint submitted successfully!");
      form.reset();
      loadComplaints(user.email);
    })
    .catch(err => {
      console.error("Firestore Add Error:", err);
      alert("Error submitting complaint. Please try again.");
    });
});

// FETCH & DISPLAY COMPLAINTS
function loadComplaints(studentId) {
  const list = document.getElementById("complaintList");
  list.innerHTML = "<li>Loading your complaints...</li>";

  firebase.firestore().collection("complaints")
    .where("student_id", "==", studentId)
    .orderBy("timestamp", "desc")
    .get()
    .then(snapshot => {
      list.innerHTML = "";
      if (snapshot.empty) {
        list.innerHTML = "<li>No complaints found.</li>";
        return;
      }
      snapshot.forEach(doc => {
        const c = doc.data();
        const formattedDate = new Date(c.timestamp.toDate ? c.timestamp.toDate() : c.timestamp).toLocaleString();
        list.innerHTML += `
          <li>
            <strong>${c.title}</strong><br>
            <small><em>${formattedDate}</em> • ${c.category} • Priority: ${c.priority}</small><br>
            ${c.description}<br>
            <em>Status: ${c.status}</em>
            <hr>
          </li>`;
      });
    })
    .catch(err => {
      console.error("Firestore Load Error:", err);
      list.innerHTML = "<li>Error loading complaints. Check console for details.</li>";
    });
}

// LOGOUT FUNCTION
function logout() {
  firebase.auth().signOut()
    .then(() => {
      window.location.href = "index.html";
    })
    .catch((error) => {
      console.error("Logout Error:", error);
      alert("Logout failed. Please try again.");
    });
}

// NAV MENU TOGGLE (for mobile)
function toggleMenu() {
  const nav = document.getElementById("navLinks");
  nav.classList.toggle("show");
}
