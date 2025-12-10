const avatar = document.getElementById('avatar')
const login = document.getElementById('login')
const error = document.getElementById('error')
const userInput = document.getElementById('user_input')

async function getGitHubUser() {
    let username = userInput.value.trim()
    login.style.opacity = 0
    avatar.style.display = "none"
    error.innerHTML = ""

    if (!username) {
        error.innerHTML = "Введите имя пользователя!"
        return
    }

    let response = await fetch(`https://api.github.com/search/users?q=${username}`)
    let data = await response.json()

    if (data.items.length === 0) {
        error.innerHTML = "Пользователь не найден"
        return
    }

    avatar.src = data.items[0].avatar_url
    avatar.style.display = "block"

    login.innerHTML = data.items[0].login
    setTimeout(() => {
        login.style.opacity = 1
    }, 150)
}