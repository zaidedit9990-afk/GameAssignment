var correctAnswer = 7; 
var userGuess = +prompt("Enter a number between 1 to 10:");


if (userGuess === correctAnswer) {
    console.log("🎯 Correct!");
    alert("🎯 Correct!");
}
else if (userGuess === correctAnswer - 1 || userGuess === correctAnswer + 1) {
    console.log("Bas ek step door ho");
    alert("Bas ek step door ho");
}
else if (userGuess === correctAnswer - 2 || userGuess === correctAnswer + 2) {
    console.log("Thoda sa or try karo");
    alert("Thoda sa or try karo");
}
else if (userGuess === correctAnswer - 3 || userGuess === correctAnswer + 3) {
    console.log("Qareeb ho rahe ho");
    alert("Qareeb ho rahe ho");
}
else if (userGuess === correctAnswer - 4 || userGuess === correctAnswer + 4) {
    console.log("Thoda sa better guess");
    alert("Thoda sa better guess");
}
else {
    console.log("Low guess hai");
    alert("Low guess hai");
}
