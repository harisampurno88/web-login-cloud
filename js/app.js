// js/app.js

// Tombol register
document.getElementById("registerBtn").addEventListener("click", async () => {
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  try {
    const userCredential = await auth.createUserWithEmailAndPassword(email, password);
    const user = userCredential.user;

    await db.collection("users").doc(user.uid).set({
      email: email,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    alert("Registrasi berhasil! Silakan login.");
  } catch (error) {
    alert("Error: " + error.message);
  }
});

// Tombol login
document.getElementById("loginBtn").addEventListener("click", async () => {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    await auth.signInWithEmailAndPassword(email, password);
    alert("Login berhasil!");
    window.location.href = "dashboard.html";
  } catch (error) {
    alert("Login gagal: " + error.message);
  }
});
