if (!localStorage.getItem("users")) {
    const users = [
        {
            login: "admin",
            parol: "2011",
        },
    ];
    localStorage.setItem("users", JSON.stringify(users))
}

let loginbtn = document.querySelector(".subbtn")
if (loginbtn) {
    loginbtn.addEventListener("click", loginFind)
}

function loginFind() {
    let login = document.querySelector(".login").value.trim()
    let parol = document.querySelector(".parol").value.trim()
    let erortext = document.querySelector(".erortext")

    if (login === "" || parol === "") {
        erortext.textContent = "Nimadir Xato ketti Yana bir bor urinib Ko'ring"
        return
    }

    const users = JSON.parse(localStorage.getItem("users"))
    const founduser = users.find((user) => user.login === login && user.parol === parol)

    if (founduser) {
        localStorage.setItem("auth", "true")
        localStorage.setItem("currentuser", founduser.login)
        window.location.href = "home.html"
    } else {
        erortext.textContent = "Nimadir xato ketti qaytadan urining!"
    }
}