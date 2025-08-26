const generateNumBtn = document.querySelector(".generate-numbers-btn")
const playerOne = document.querySelector(".player-one")
const playerTwo = document.querySelector(".player-two")
const displayWinner = document.querySelector(".display-winner")


generateNumBtn.addEventListener("click", () => {
    const randomNumOne = Math.floor(Math.random() * 6) + 1
    const randomNumTwo = Math.floor(Math.random() * 6) + 1

    playerOne.textContent = randomNumOne
    playerTwo.textContent = randomNumTwo

    declaringWinner(randomNumOne, randomNumTwo)
})

function declaringWinner(randomNumOne, randomNumTwo) {
    if (randomNumOne > randomNumTwo) {
        displayWinner.textContent = "Player number one has won!"
    } else if (randomNumTwo > randomNumOne) {
        displayWinner.textContent = "Player number two has won!"
    } else { 
        displayWinner.textContent = "Tie! Try again"
    }
}