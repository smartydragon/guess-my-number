var maxNum = Number(document.getElementById("range").value);
var numberToGuess = Math.ceil(Math.random() * maxNum);
var submitButton = document.getElementById("submitButton");
var attempts = 0;
for (let i = 0; i < 10; i++) {
    document.getElementById(i).addEventListener("click", function () {
        var guess = Number(document.getElementById("guess").value);
        guess = guess * 10 + i;
        document.getElementById("guess").value = guess;
    });
}
submitButton.addEventListener("click", function () {
    attempts++;
    var guess = Number(document.getElementById("guess").value);
    if (guess === numberToGuess) {
        document.getElementById("highLow").innerHTML = "Correct! You guessed it in " + attempts + " attempts.";
    } else if (guess < numberToGuess) {
        document.getElementById("highLow").innerHTML = "Too low... Try again!";
    } else {
        document.getElementById("highLow").innerHTML = "Too high... Try again!";
    }
    guess = null;
});

