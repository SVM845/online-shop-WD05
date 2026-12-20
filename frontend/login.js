const loginTab = document.getElementById("login-tab");
const signupTab = document.getElementById("signup-tab");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const loginError = document.getElementById("login-error");

loginTab.addEventListener("click", () => {
    loginTab.classList.add("active");
    signupTab.classList.remove("active");

    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");
});

signupTab.addEventListener("click", () => {
    signupTab.classList.add("active");
    loginTab.classList.remove("active");

    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
});

signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const password = document.getElementById("signup-password").value;
    const confirm = document.getElementById("signup-confirm").value;
    const fullname = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;

    if (password !== confirm) {
        alert("رمزهای عبور مطابقت ندارند!");
        return;
    }

    console.log({
        full_name: fullname,
        email: email,
        password: password
    });
    const response = await fetch("http://127.0.0.1:8000/api/users/register/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            full_name: fullname,
            email: email,
            password: password
        })
    });


    const data = await response.json();
    if (response.ok) {
        const loginResponse = await fetch(
            "http://127.0.0.1:8000/api/users/login/",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    identifier: email,
                    password: password
                })
            }
        );

        const loginData = await loginResponse.json();

        if (loginResponse.ok) {
            sessionStorage.setItem("authToken", loginData.token);
            alert("ثبت نام با موفقیت انجام شد")
            window.location.href = "index.html";
        } else {
            console.log("Automatic login failed:", loginData);
        }

    } else {
        console.log("Signup failed:", data);
    }
    console.log(data);
    console.log("Status:", response.status);
    console.log("Django error:", data);
    // console.log("Success:", response.ok);
    // console.log("Response:", data);
});


async function getUserProfile() {
    const token = sessionStorage.getItem("authToken");

    if (!token) {
        console.log("User is not logged in.");
        return;
    }

    try {
        const response = await fetch(
            "http://127.0.0.1:8000/api/users/profile/",
            {
                method: "GET",
                headers: {
                    "Authorization": `Token ${token}`
                }
            }
        );

        const data = await response.json();

        if (response.ok) {
            console.log("User profile:", data);
        } else {
            console.log("Profile error:", data);
        }

    } catch (error) {
        console.error("Request failed:", error);
    }
}



loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const password = document.getElementById("login-password").value;
    const identifier = document.getElementById('login-email').value;
    const response = await fetch("http://127.0.0.1:8000/api/users/login/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            identifier: identifier,
            password: password
        })
    });


    const data = await response.json();
    console.log(data);

    if (response.ok) {
        sessionStorage.setItem("authToken", data.token);
        await getUserProfile();
        console.log("Token saved!");
        window.location.href = "./index.html";
    } else {
        loginError.classList.remove("hidden");
    }
    console.log("Status:", response.status);



    // console.log("Django error:", data);
    // console.log("Success:", response.ok);
    // console.log("Response:", data);
});

