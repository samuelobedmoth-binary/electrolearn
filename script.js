
const moduleData = [
  {year:1,semester:1,code:"DTEM 111",title:"Engineering Mathematics I"},
  {year:1,semester:1,code:"DTIT 117",title:"Computer Applications"},
  {year:1,semester:1,code:"DTCH 111",title:"Communication Skills"},
  {year:1,semester:1,code:"DTME 111",title:"Production Technology I"},
  {year:1,semester:1,code:"DTME 112",title:"Mechanical Engineering Science I"},
  {year:1,semester:1,code:"DTME 113",title:"Engineering Drawing"},
  {year:1,semester:1,code:"DTME 114",title:"Health, Safety and Environment"},
  {year:1,semester:1,code:"DTEE 111",title:"Electrical Engineering Science I"},
  {year:1,semester:1,code:"DTEE 112",title:"Electrical Installation Technology"},
  {year:1,semester:1,code:"DTEE 113",title:"Real Life Project I"},

  {year:1,semester:2,code:"DTEM 121",title:"Engineering Mathematics II"},
  {year:1,semester:2,code:"DTME 123",title:"Mechanical Engineering Science II"},
  {year:1,semester:2,code:"DTME 126",title:"Solar Energy"},
  {year:1,semester:2,code:"DTEE 121",title:"Electrical Engineering Science II"},
  {year:1,semester:2,code:"DTEE 122",title:"Electrical Power I"},
  {year:1,semester:2,code:"DTEE 123",title:"Electrical Engineering Drawing"},
  {year:1,semester:2,code:"DTEE 124",title:"Introduction to Measurement"},
  {year:1,semester:2,code:"DTEE 125",title:"Electronics I"},
  {year:1,semester:2,code:"DTEE 126",title:"Real Life Project II"},

  {year:2,semester:1,code:"DTEM 211",title:"Engineering Mathematics III"},
  {year:2,semester:1,code:"DTME 216",title:"Basics of Oil and Gas Systems"},
  {year:2,semester:1,code:"DTME 217",title:"Fabrication and Welding Technology"},
  {year:2,semester:1,code:"DTEE 211",title:"Electrical Engineering Science III"},
  {year:2,semester:1,code:"DTEE 212",title:"Electrical Power II"},
  {year:2,semester:1,code:"DTEE 213",title:"Computer Aided Design"},
  {year:2,semester:1,code:"DTEE 214",title:"Fundamentals of Communication Systems"},
  {year:2,semester:1,code:"DTEE 215",title:"Electronics II"},
  {year:2,semester:1,code:"DTEE 216",title:"Real Life Project III"},

  {year:2,semester:2,code:"DTCH 221",title:"Kiswahili"},
  {year:2,semester:2,code:"DTCH 222",title:"Entrepreneurship Skills"},
  {year:2,semester:2,code:"DTME 221",title:"Industrial Organisation and Management"},
  {year:2,semester:2,code:"DTME 224",title:"Wind Energy"},
  {year:2,semester:2,code:"DTEE 221",title:"Electrical Workshop Technology and Practice"},
  {year:2,semester:2,code:"DTEE 222",title:"Electronics III"},
  {year:2,semester:2,code:"DTEE 223",title:"Instrumentation and Control"},
  {year:2,semester:2,code:"DTEE 224",title:"Real Life Project IV"}
];

const trainingData = [
  {year:1,code:"DTEE 131",title:"Industrial Training I"},
  {year:2,code:"DTEE 231",title:"Industrial Training II"}
];

const topicData = {
  "DTEM 111": [
    {name:"Elements of Mathematics",hours:6},
    {name:"Polynomials",hours:8},
    {name:"Vector Analysis",hours:8},
    {name:"Indices",hours:8},
    {name:"Logarithms",hours:6},
    {name:"Linear Algebra",hours:8},
    {name:"Trigonometry",hours:16}
  ]
};

let selectedYear = 1;
let selectedSemester = 1;
let trainingYear = 0;

function showPage(id,button) {
  document.querySelectorAll(".page").forEach(p =>
    p.classList.remove("active")
  );

  document.getElementById(id).classList.add("active");

  document.querySelectorAll("nav button").forEach(b =>
    b.classList.remove("active")
  );

  if(button) {
    button.classList.add("active");
  } else {
    const index = ["home","courses","papers","quiz","progress"].indexOf(id);
    if(index >= 0) {
      document.querySelectorAll("nav button")[index].classList.add("active");
    }
  }

  window.scrollTo(0,0);
}

function renderModules() {
  const list = document.getElementById("moduleList");

  let modules = trainingYear
    ? trainingData.filter(m => m.year === trainingYear)
    : moduleData.filter(m =>
        m.year === selectedYear &&
        m.semester === selectedSemester
      );

  document.getElementById("catalogueTitle").textContent =
    trainingYear
      ? "Year " + trainingYear + " - Industrial Training"
      : "Year " + selectedYear + " - Semester " + selectedSemester;

  document.getElementById("moduleCount").textContent =
    modules.length + " module(s) available";

  list.innerHTML = "";

  modules.forEach(m => {
    const card = document.createElement("div");
    card.className = "module-card";

    const code = document.createElement("span");
    code.className = "module-code";
    code.textContent = m.code;

    const title = document.createElement("h3");
    title.textContent = m.title;

    const btn = document.createElement("button");
    btn.textContent = "View module";
    btn.onclick = () => openModule(m.code);

    card.append(code,title,btn);
    list.appendChild(card);
  });
}

function selectYear(year) {
  selectedYear = year;
  trainingYear = 0;

  document.getElementById("year1Btn").classList.toggle("active",year===1);
  document.getElementById("year2Btn").classList.toggle("active",year===2);

  renderModules();
}

function selectSemester(semester) {
  selectedSemester = semester;
  trainingYear = 0;

  document.getElementById("sem1Btn").classList.toggle("active",semester===1);
  document.getElementById("sem2Btn").classList.toggle("active",semester===2);

  renderModules();
}

function showTraining(year) {
  trainingYear = year;
  renderModules();
}

function openModule(code) {
  const m = moduleData.find(x => x.code === code) ||
            trainingData.find(x => x.code === code);

  if(!m) return;

  document.getElementById("detailTitle").textContent = "Module Information";
  document.getElementById("detailCode").textContent = "Module code: " + m.code;
  document.getElementById("detailName").textContent = m.title;
  document.getElementById("detailDescription").textContent =
    "Year " + m.year + (m.semester ? " - Semester " + m.semester : " - Industrial Training");

  const topics = topicData[code] || [];
  const list = document.getElementById("topicList");
  list.innerHTML = "";

  if(!topics.length) {
    list.textContent = "Detailed learning materials are being prepared.";
  }

  topics.forEach((topic,i) => {
    const card = document.createElement("div");
    card.className = "module-card";

    const title = document.createElement("h3");
    title.textContent = (i+1) + ". " + topic.name;

    const hours = document.createElement("p");
    hours.textContent = topic.hours + " hours";

    card.append(title,hours);
    list.appendChild(card);
  });

  showPage("moduleDetail");
}

const questions = [
  {q:"What is the unit of electric current?",a:["Volt","Ampere","Ohm","Watt"],correct:1},
  {q:"What is the unit of resistance?",a:["Ohm","Watt","Ampere","Volt"],correct:0},
  {q:"What is Ohm's Law?",a:["P=I×R","V=I×R","I=V×R","R=V×I"],correct:1}
];

let current = 0;
let score = 0;
let answered = false;

function loadQuestion() {
  answered = false;
  const q = questions[current];

  document.getElementById("questionNumber").textContent =
    "Question " + (current+1) + " of " + questions.length;

  document.getElementById("question").textContent = q.q;
  document.getElementById("feedback").textContent = "";
  document.getElementById("nextButton").textContent = "Next question";

  const options = document.getElementById("options");
  options.innerHTML = "";

  q.a.forEach((answer,index) => {
    const btn = document.createElement("button");
    btn.textContent = answer;
    btn.className = "option";

    btn.onclick = () => selectAnswer(index);
    options.appendChild(btn);
  });
}

function selectAnswer(index) {
  if(answered) return;
  answered = true;

  const correct = questions[current].correct;

  document.querySelectorAll(".option").forEach((btn,i) => {
    btn.disabled = true;
    if(i === correct) btn.classList.add("selected");
  });

  if(index === correct) {
    score++;
    document.getElementById("feedback").textContent = "Correct! Well done.";
  } else {
    document.getElementById("feedback").textContent =
      "Incorrect. Correct answer: " + questions[current].a[correct];
  }

  document.getElementById("scoreDisplay").textContent = score;
  document.getElementById("nextButton").textContent =
    current === questions.length-1 ? "Finish quiz" : "Next question";
}

function nextQuestion() {
  if(!answered) {
    document.getElementById("feedback").textContent =
      "Please select an answer first.";
    return;
  }

  if(current < questions.length-1) {
    current++;
    loadQuestion();
  } else {
    document.getElementById("question").textContent =
      "Quiz completed! Score: " + score + "/" + questions.length;

    document.getElementById("questionNumber").textContent = "Results";
    document.getElementById("options").innerHTML = "";
    document.getElementById("feedback").textContent =
      "Keep learning and improving!";
    document.getElementById("nextButton").textContent = "Try again";
    document.getElementById("nextButton").onclick = restartQuiz;
  }
}

function restartQuiz() {
  current = 0;
  score = 0;
  document.getElementById("scoreDisplay").textContent = 0;
  document.getElementById("nextButton").onclick = nextQuestion;
  loadQuestion();
}

renderModules();
loadQuestion();

// Register ElectroLearn Service Worker

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .then(registration => {
        console.log(
          "ElectroLearn Service Worker registered:",
          registration.scope
        );
      })
      .catch(error => {
        console.error(
          "Service Worker registration failed:",
          error
        );
      });
  });
}

