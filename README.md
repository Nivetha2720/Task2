const quizData = {

JavaScript:[
{
question:"Which company developed JavaScript?",
answers:["Google","Netscape","Oracle","Microsoft"],
correct:1
},
{
question:"What does DOM stand for?",
answers:[
"Document Object Model",
"Data Object Model",
"Desktop Object Method",
"Document Order Method"
],
correct:0
},
{
question:"Which keyword declares a variable?",
answers:["var","int","float","string"],
correct:0
}
],

HTML:[
{
question:"HTML stands for?",
answers:[
"Hyper Text Markup Language",
"Home Tool Markup Language",
"Hyperlinks Text Markup Language",
"Hyper Transfer Markup Language"
],
correct:0
},
{
question:"Which tag creates a hyperlink?",
answers:["img","a","h1","div"],
correct:1
},
{
question:"Which tag inserts an image?",
answers:["img","image","pic","src"],
correct:0
}
],

CSS:[
{
question:"CSS stands for?",
answers:[
"Cascading Style Sheets",
"Creative Style System",
"Computer Style Sheets",
"Colorful Style Sheet"
],
correct:0
},
{
question:"Which property changes text color?",
answers:[
"font-color",
"background",
"color",
"text-style"
],
correct:2
},
{
question:"Which property changes background color?",
answers:[
"background-color",
"color",
"font-size",
"margin"
],
correct:0
}
]

};

let questions = [];
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

const question = document.getElementById("question");
const answers = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const skipBtn = document.getElementById("skipBtn");
const timerText = document.getElementById("timer");
const progressBar = document.getElementById("progressBar");
const questionCount = document.getElementById("questionCount");
const result = document.getElementById("result");

document.getElementById("highScore").textContent =
localStorage.getItem("highScore") || 0;

document.getElementById("themeBtn")
.addEventListener("click", () => {
document.body.classList.toggle("dark");
});

document.getElementById("startBtn")
.addEventListener("click", startQuiz);

function startQuiz(){

const category =
document.getElementById("category").value;

const difficulty =
document.getElementById("difficulty").value;

questions = [...quizData[category]];

questions.sort(() => Math.random() - 0.5);

if(difficulty === "Easy"){
window.defaultTime = 20;
}
else if(difficulty === "Medium"){
window.defaultTime = 15;
}
else{
window.defaultTime = 10;
}

currentQuestion = 0;
score = 0;

document.getElementById("setup")
.classList.add("hidden");

document.getElementById("quiz")
.classList.remove("hidden");

result.innerHTML = "";

showQuestion();
}

function showQuestion(){

resetState();

const q = questions[currentQuestion];

question.textContent = q.question;

questionCount.textContent =
`Question ${currentQuestion + 1} / ${questions.length}`;

progressBar.style.width =
((currentQuestion + 1) / questions.length) * 100 + "%";

q.answers.forEach((answer,index)=>{

const btn = document.createElement("button");

btn.textContent = answer;

btn.classList.add("btn","answer-btn");

btn.addEventListener("click",()=>{

selectAnswer(index);

});

answers.appendChild(btn);

});

startTimer();
}

function startTimer(){

clearInterval(timer);

timeLeft = window.defaultTime;

timerText.textContent = timeLeft;

timer = setInterval(()=>{

timeLeft--;

timerText.textContent = timeLeft;

if(timeLeft <= 0){

clearInterval(timer);

disableButtons();

nextBtn.classList.remove("hidden");

}

},1000);
}

function selectAnswer(index){

clearInterval(timer);

const correct =
questions[currentQuestion].correct;

Array.from(answers.children)
.forEach((btn,i)=>{

btn.disabled = true;

if(i === correct){
btn.classList.add("correct");
}

});

if(index === correct){
score++;
}
else{
answers.children[index]
.classList.add("wrong");
}

nextBtn.classList.remove("hidden");
}

function disableButtons(){

Array.from(answers.children)
.forEach(btn=>{
btn.disabled = true;
});

}

function resetState(){

answers.innerHTML = "";

nextBtn.classList.add("hidden");

}

nextBtn.addEventListener("click", nextQuestion);

skipBtn.addEventListener("click", nextQuestion);

function nextQuestion(){

currentQuestion++;

if(currentQuestion < questions.length){
showQuestion();
}
else{
showResult();
}

}

function showResult(){

clearInterval(timer);

document.getElementById("quiz")
.classList.add("hidden");

let percentage =
((score / questions.length) * 100).toFixed(1);

let message = "📚 Keep Practicing";

if(percentage >= 90){
message = "🏆 Excellent";
}
else if(percentage >= 70){
message = "👏 Good Job";
}

let highScore =
localStorage.getItem("highScore") || 0;

if(score > highScore){
localStorage.setItem("highScore", score);
}

result.innerHTML = `
<h2>Quiz Completed 🎉</h2>
<p><strong>Score:</strong> ${score}/${questions.length}</p>
<p><strong>Percentage:</strong> ${percentage}%</p>
<p>${message}</p>

<button class="btn" onclick="location.reload()">
Play Again
</button>
`;
}