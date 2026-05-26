// Hardcoded questions updated with recent 2026 events and tech breakthroughs
const questions = [
    {
        question: "Which tech company announced the 'Tau Scaling Law' in May 2026 to design cutting-edge chips without relying on geometric scaling?",
        answers: ["Apple", "Huawei", "NVIDIA", "Intel"],
        correct: "Huawei"
    },
    {
        question: "In May 2026, which country's space startups made headlines for breakthroughs in 3D-printed rocket clusters and orbital AI data centers?",
        answers: ["Japan", "India", "Germany", "Canada"],
        correct: "India"
    },
    {
        question: "Which major operating system is receiving a massive AI integration and overhaul throughout 2026 using Gemini?",
        answers: ["Android", "Windows", "Linux", "iOS"],
        correct: "Android"
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");

let score = 0;

function showQuestion() {
    answerButtons.innerHTML = "";
    
    // Pick a random question from our updated list
    let randomIndex = Math.floor(Math.random() * questions.length);
    let currentQuestion = questions[randomIndex];
    
    questionElement.innerHTML = currentQuestion.question + " | Score: " + score;
    
    currentQuestion.answers.forEach(function(answer) {
        const button = document.createElement("button");
        button.innerHTML = answer;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        
        button.onclick = function() {
            if (answer === currentQuestion.correct) {
                score = score + 5;
            } else {
                score = score - 1;
                if (score < 0) {
                    score = 0;
                }
            }
            
            if (score >= 15) {
                questionElement.innerHTML = "YOU WIN! Final Score: " + score;
                answerButtons.innerHTML = "";
                return;
            }
            
            showQuestion();
        };
    });
}

// Start the quiz normally when the page loads
showQuestion();
