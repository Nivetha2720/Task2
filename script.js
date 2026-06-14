const questions = [

{
question:"Which language is used for styling web pages?",
answers:[
{text:"HTML",correct:false},
{text:"CSS",correct:true},
{text:"Python",correct:false},
{text:"Java",correct:false}
]
},

{
question:"Which company developed JavaScript?",
answers:[
{text:"Google",correct:false},
{text:"Netscape",correct:true},
{text:"Microsoft",correct:false},
{text:"Oracle",correct:false}
]
},

{
question:"What does DOM stand for?",
answers:[
{text:"Document Object Model",correct:true},
{text:"Data Object Model",correct:false},
{text:"Desktop Object Method",correct:false},
{text:"Document Order Model",correct:false}
]
},

{
question:"Which keyword declares a variable?",
answers:[
{text:"var",correct:true},
{text:"integer",correct:false},
{text:"float",correct:false},
{text:"define",correct:false}
]
},

{
question:"Which method selects an element by ID?",
answers:[
{text:"querySelector()",correct:false},
{text:"getElementById()",correct:true},
{text:"getElements()",correct:false},
{text:"selectById()",correct:false}
]
},

{
question:"Which symbol is used for comments?",
answers:[
{text:"//",correct:true},
{text:"#",correct:false},
{text:"**",correct:false},
{text:"<!-- -->",correct:false}
]
}

];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const progressBar = document.getElementById("progress-bar");
const timerElement = document.getElementById("timer");
const questionCount = document.getElementById("question-count");
const highScoreElement = document.getElementById("high-score");

let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;

questions.sort(() => Math.random() - 0.5);

function startQuiz(){

currentQuestionIndex = 0;
score = 0;

let highScore = localStorage.getItem("highScore") || 0;
highScoreElement.innerText = highScore;

nextButton.innerText = "Next Question";

showQuestion();
}

function showQuestion(){

resetState();

startTimer();

let currentQuestion = questions[currentQuestionIndex];

questionCount.innerText =
`Question ${currentQuestionIndex + 1}/${questions.length}`;

questionElement.innerText = currentQuestion.question;

let progress =
((currentQuestionIndex + 1) / questions.length) * 100;

progressBar.style.width = progress + "%";

currentQuestion.answers.forEach(answer => {

const button = document.createElement("button");

button.innerText = answer.text;

button.classList.add("btn");

if(answer.correct){
button.dataset.correct = answer.correct;
}

button.addEventListener("click", selectAnswer);

answerButtons.appendChild(button);

});
}

function resetState(){

clearInterval(timer);

nextButton.style.display = "none";

while(answerButtons.firstChild){
answerButtons.removeChild(answerButtons.firstChild);
}
}

function startTimer(){

timeLeft = 15;

timerElement.innerText = timeLeft;

timer = setInterval(() => {

timeLeft--;

timerElement.innerText = timeLeft;

if(timeLeft <= 0){

clearInterval(timer);

disableAnswers();

nextButton.style.display = "block";
}

},1000);
}

function selectAnswer(e){

clearInterval(timer);

const selectedBtn = e.target;

const isCorrect =
selectedBtn.dataset.correct === "true";

if(isCorrect){
selectedBtn.classList.add("correct");
score++;
}else{
selectedBtn.classList.add("wrong");
}

Array.from(answerButtons.children).forEach(button=>{

if(button.dataset.correct === "true"){
button.classList.add("correct");
}

button.disabled = true;

});

nextButton.style.display = "block";
}

function disableAnswers(){

Array.from(answerButtons.children).forEach(button=>{

if(button.dataset.correct === "true"){
button.classList.add("correct");
}

button.disabled = true;

});
}

function showScore(){

resetState();

questionElement.innerHTML =
`🎉 Quiz Finished!<br><br>Your Score: ${score}/${questions.length}`;

let highScore = localStorage.getItem("highScore") || 0;

if(score > highScore){

localStorage.setItem("highScore", score);

highScoreElement.innerText = score;
}

nextButton.innerText = "Play Again";
nextButton.style.display = "block";
}

function handleNextButton(){

currentQuestionIndex++;

if(currentQuestionIndex < questions.length){
showQuestion();
}
else{
showScore();
}
}

nextButton.addEventListener("click", () => {

if(currentQuestionIndex < questions.length){
handleNextButton();
}
else{
questions.sort(() => Math.random() - 0.5);
startQuiz();
}

});

document.getElementById("theme-btn")
.addEventListener("click", () => {

document.body.classList.toggle("dark-mode");

});

startQuiz();
