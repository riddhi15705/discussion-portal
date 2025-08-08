let questions = JSON.parse(localStorage.getItem("Questions")) || [];
let responses = JSON.parse(localStorage.getItem("Responses")) || [];

let titlearray = [...questions];
let responsearray = [...responses];


let maindiv = document.createElement("div");
maindiv.style.display = "flex";
maindiv.style.flexDirection = "column";
maindiv.style.width = "2000px";
document.body.appendChild(maindiv);

let headingdiv = document.createElement("div");
headingdiv.style.height = "100px";
headingdiv.style.width = "1000px";
headingdiv.style.backgroundColor = "green";
headingdiv.innerText = "DISCUSSION PORTAL";
headingdiv.style.fontSize = "50px";
headingdiv.style.color = "white";
maindiv.appendChild(headingdiv);

let fulleftdiv = document.createElement("div");
fulleftdiv.style.display = "flex";
fulleftdiv.style.flexDirection = "column";
fulleftdiv.style.width = "400px";
fulleftdiv.style.height = "700px";
fulleftdiv.style.border = "1px solid grey";

let controlPanel = document.createElement("div");
controlPanel.style.display = "flex";
controlPanel.style.alignItems = "center";
controlPanel.style.padding = "10px";
controlPanel.style.border = "1px solid grey";
controlPanel.style.backgroundColor = "white";
controlPanel.style.height = "150px";

let questionform = document.createElement("button");
questionform.innerText = "NEW QUESTION FORM";
questionform.style.backgroundColor = "lightgreen";
questionform.style.border = "1px solid sky";
questionform.style.color = "black";
questionform.style.height = "50px";
questionform.style.width = "150px";
questionform.style.marginRight = "10px";

let searchbar = document.createElement("input");
searchbar.type = "text";
searchbar.placeholder = "Search";
searchbar.style.width = "150px";
searchbar.style.height = "40px";
searchbar.id = "searchbar";

let addbutton = document.createElement("button");
addbutton.style.height = "40px";
addbutton.style.width = "50px";
addbutton.innerText = "ADD";

controlPanel.appendChild(questionform);
controlPanel.appendChild(searchbar);
controlPanel.appendChild(addbutton);

let belowdiv = document.createElement("div");
belowdiv.style.width = "400px";
belowdiv.style.height = "500px";
belowdiv.style.backgroundColor = "grey";
belowdiv.style.overflowY = "auto";
belowdiv.style.border = "1px solid grey";
belowdiv.id = "bd";

fulleftdiv.appendChild(controlPanel);
fulleftdiv.appendChild(belowdiv);

let rightdiv = document.createElement("div");
rightdiv.style.width = "600px";
rightdiv.style.border = "1px solid grey";
rightdiv.style.display = "none";
rightdiv.style.flexDirection = "column";
rightdiv.style.padding = "10px";

let headingright = document.createElement("h1");
headingright.innerText = "WELCOME To Discussion Portal !";

let para = document.createElement("p");
para.innerText = "Enter a subject and question to get started";
para.style.fontWeight = "bold";

let title = document.createElement("input");
title.placeholder = "Subject";
title.id = "tl";
title.style.width = "300px";
title.style.margin = "10px 0";

let txt = document.createElement("textarea");
txt.placeholder = "Question";
txt.id = "text";
txt.style.width = "500px";
txt.style.height = "150px";

let submitbutton = document.createElement("button");
submitbutton.innerText = "Submit";
submitbutton.style.width = "100px";
submitbutton.style.marginTop = "10px";
submitbutton.style.backgroundColor = "lightgreen";

let nextrightdiv = document.createElement("div");
nextrightdiv.style.width = "600px";
nextrightdiv.style.border = "1px solid grey";
nextrightdiv.style.display = "none";
nextrightdiv.style.flexDirection = "column";
nextrightdiv.style.padding = "10px";

let h22 = document.createElement("h2");
h22.innerText = "Question";
h22.style.color = "grey";

let parabox = document.createElement("div");
parabox.style.backgroundColor = "#f0f0f0";
parabox.style.padding = "10px";
parabox.style.marginBottom = "10px";
parabox.style.whiteSpace = "pre-wrap";

let resolve = document.createElement("button");
resolve.innerText = "Resolve";
resolve.style.marginBottom = "10px";
resolve.style.backgroundColor = "lightgreen";

resolve.addEventListener("click", () => {
  const currentText = parabox.innerText.trim();

  // Filter out the clicked question
  titlearray = titlearray.filter(q => `${q.title}\n${q.questions}`.trim() !== currentText);

  // Save the updated array
  localStorage.setItem("Questions", JSON.stringify(titlearray));

  // Re-render the question list
  renderAllQuestions();

  // Hide the detail view
  nextrightdiv.style.display = "none";
});



let responseLabel = document.createElement("p");
responseLabel.innerText = "Response";
responseLabel.style.fontWeight = "bold";

let responseContainer = document.createElement("div");
responseContainer.id = "response";
responseContainer.style.maxHeight = "200px";
responseContainer.style.overflowY = "auto";

let addresponse = document.createElement("h2");
addresponse.innerText = "Add Response";
addresponse.style.color = "grey";

let names = document.createElement("input");
names.placeholder = "Enter name";
names.id = "name";
names.style.width = "200px";
names.style.margin = "10px 0";

let comment = document.createElement("textarea");
comment.placeholder = "Enter solution";
comment.id = "comment";
comment.style.width = "500px";
comment.style.height = "150px";

let submitbutton2 = document.createElement("button");
submitbutton2.innerText = "Submit";
submitbutton2.style.marginTop = "10px";
submitbutton2.style.backgroundColor = "lightgreen";

rightdiv.append(headingright, para, title, txt, submitbutton);
nextrightdiv.append(h22, parabox, resolve, responseLabel, responseContainer, addresponse, names, comment, submitbutton2);

let layout = document.createElement("div");
layout.style.display = "flex";
layout.append(fulleftdiv, rightdiv, nextrightdiv);
maindiv.appendChild(layout);

addbutton.onclick = () => {
  title.value = "";
  txt.value = "";
  rightdiv.style.display = "block";
  nextrightdiv.style.display = "none";
};

submitbutton.onclick = () => {
  if (title.value === "" || txt.value === "") {
    alert("Fill subject and question box");
    return;
  }
  const q = { title: title.value, questions: txt.value };
  titlearray.push(q);
  localStorage.setItem("Questions", JSON.stringify(titlearray));
  renderQuestion(q);
  rightdiv.style.display = "none";
};

submitbutton2.onclick = () => {
  if (names.value === "" || comment.value === "") {
    alert("Fill name and solution box");
    return;
  }
  const r = { names: names.value, comments: comment.value };
  responsearray.push(r);
  localStorage.setItem("Responses", JSON.stringify(responsearray));
  renderResponse(r);
  names.value = "";
  comment.value = "";
};

function renderQuestion(q) {
  const btn = document.createElement("button");
  btn.innerText = `${q.title}\n${q.questions}`;
  btn.style.width = "380px";
  btn.style.margin = "10px";
  btn.style.textAlign = "left";
  btn.style.whiteSpace = "pre-wrap";

  btn.onclick = () => {
    parabox.innerText = `${q.title}\n${q.questions}`;
    rightdiv.style.display = "none";
    nextrightdiv.style.display = "flex";
    renderAllResponses();
  };

  belowdiv.appendChild(btn);
}

function renderResponse(r) {
  const btn = document.createElement("button");
  btn.innerText = `${r.names}\n${r.comments}`;
  btn.style.margin = "10px";
  btn.style.backgroundColor = "pink";
  btn.style.whiteSpace = "pre-wrap";
  responseContainer.appendChild(btn);
}

function renderAllResponses() {
  responseContainer.innerHTML = "";
  responsearray.forEach(renderResponse);
}

function renderAllQuestions() {
  belowdiv.innerHTML = "";
  titlearray.forEach(renderQuestion);
}

searchbar.addEventListener("input", () => {
  const q = searchbar.value.toLowerCase();
  const allButtons = belowdiv.querySelectorAll("button");
  allButtons.forEach(btn => {
    btn.style.display = btn.innerText.toLowerCase().includes(q) ? "block" : "none";
  });
});

renderAllQuestions();
renderAllResponses();
