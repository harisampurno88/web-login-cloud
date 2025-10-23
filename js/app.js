const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loading = document.getElementById("loading");

function showLoading() {
  if (loading) loading.classList.remove("hidden");
}

function hideLoading() {
  if (loading) loading.classList.add("hidden");
}

// Login
if (loginBtn) {
  loginBtn.addEventListener("click", () => {
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!email || !password) {
      alert("Email dan password harus diisi!");
      return;
    }

    showLoading();

    firebase.auth().signInWithEmailAndPassword(email, password)
      .then(() => {
        hideLoading();
        window.location.href = "dashboard.html";
      })
      .catch(error => {
        hideLoading();
        alert("Login gagal: " + error.message);
      });
  });
}

// Register
if (registerBtn) {
  registerBtn.addEventListener("click", () => {
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!email || !password) {
      alert("Email dan password harus diisi!");
      return;
    }

    showLoading();

    firebase.auth().createUserWithEmailAndPassword(email, password)
      .then(userCredential => {
        const user = userCredential.user;
        return firebase.firestore().collection("users").doc(user.uid).set({
          email: user.email,
          name: user.email.split("@")[0], // sementara pakai bagian depan email
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      })
      .then(() => {
        hideLoading();
        alert("Registrasi berhasil! Silakan login.");
      })
      .catch(error => {
        hideLoading();
        alert("Registrasi gagal: " + error.message);
      });
  });
}
