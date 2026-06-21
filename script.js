let num1, num2, operator, correctAnswer;
let score = 0;

function generateQuestion() {
    num1 = Math.floor(Math.random() * 20) + 1;
    num2 = Math.floor(Math.random() * 20) + 1;

    const operators = ["+", "-", "*"];
    operator = operators[Math.floor(Math.random() * operators.length)];

    switch (operator) {
        case "+":
            correctAnswer = num1 + num2;
            break;
        case "-":
            correctAnswer = num1 - num2;
            break;
        case "*":
            correctAnswer = num1 * num2;
            break;
    }

    document.getElementById("question").textContent =
        `${num1} ${operator} ${num2} = ?`;

    document.getElementById("answer").value = "";
}

function checkAnswer() {
    const userAnswer = Number(document.getElementById("answer").value);
    const message = document.getElementById("message");

    if (userAnswer === correctAnswer) {
        score++;
        message.textContent = "✅ Correct!";
        message.style.color = "green";
    } else {
        message.textContent =
            `❌ Wrong! Correct answer is ${correctAnswer}`;
        message.style.color = "red";
    }

    document.getElementById("score").textContent = score;

    setTimeout(generateQuestion, 1000);
}

generateQuestion();
