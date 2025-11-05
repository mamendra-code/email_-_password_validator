let email = document.querySelector("#email");
let passwordd = document.querySelector("#password");
let form = document.querySelector("form");

form.addEventListener("submit", function (dets) {
    dets.preventDefault();

    // clear previous messages
    document.querySelector("#emailError").textContent = "";
    document.querySelector("#passwordError").textContent = "";
    document.querySelector("#result").textContent = "";

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    let isValid = true;

    let emailans = emailRegex.test(email.value);
    let passworddans = passwordRegex.test(passwordd.value);

    if (!emailans) {
        document.querySelector("#emailError").textContent = "Incorrect email format";
        document.querySelector("#emailError").style.display = "initial";
        isValid = false;
    }

    if (!passworddans) {
        document.querySelector("#passwordError").textContent = "incorrect password";
        document.querySelector("#passwordError").style.display = "initial";
        isValid = false;
    }

    if (isValid) {
        document.querySelector("#result").textContent = "Everything is correct ✅";
        document.querySelector("#result").style.color = "green";
    }
});
