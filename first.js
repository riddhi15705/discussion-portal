function createDiscussionPortal() {
  const header = document.createElement("header");
  header.textContent = "Discussion Portal";
  header.style.backgroundColor = "teal";
  header.style.color = "white";
  header.style.padding = "20px";
  header.style.fontSize = "28px";
  header.style.fontWeight = "bold";

  

  const container = document.createElement("div");
  container.style.display = "flex";
  container.style.height = "calc(100vh - 72px)"; 

 
  const sidebar = document.createElement("div");
  sidebar.style.width = "300px";
  sidebar.style.backgroundColor = "#fff";
  sidebar.style.borderRight = "1px solid #ccc";
  sidebar.style.padding = "20px";

  const newQuestionBtn = document.createElement("button");
  newQuestionBtn.textContent = "New Question form";
  newQuestionBtn.style.backgroundColor = "#007bff";
  newQuestionBtn.style.color = "white";
  newQuestionBtn.style.border = "none";
  newQuestionBtn.style.padding = "10px 20px";
  newQuestionBtn.style.fontSize = "14px";
  newQuestionBtn.style.borderRadius = "5px";
  newQuestionBtn.style.cursor = "pointer";

  const clearQuestionBtn = document.createElement("button");
  clearQuestionBtn.textContent = "Clear All Questions";
  clearQuestionBtn.style.backgroundColor = "#dc3545";
  clearQuestionBtn.style.color = "white";
  clearQuestionBtn.style.border = "none";
  clearQuestionBtn.style.padding = "10px 20px";
  clearQuestionBtn.style.fontSize = "14px";
  clearQuestionBtn.style.borderRadius = "5px";
  clearQuestionBtn.style.cursor = "pointer";
  clearQuestionBtn.style.marginTop = "10px";

  const searchInput = document.createElement("input");
  searchInput.placeholder = "search questions...";
  searchInput.style.marginTop = "10px";
  searchInput.style.padding = "8px";
  searchInput.style.width = "100%";
  searchInput.style.border = "1px solid #ccc";
  searchInput.style.borderRadius = "4px";

  sidebar.appendChild(newQuestionBtn);
  sidebar.appendChild(clearQuestionBtn);
  sidebar.appendChild(searchInput);

  const mainContent = document.createElement("div");
  mainContent.style.flex = "1";
  mainContent.style.padding = "40px";
  mainContent.style.backgroundColor = "#fff";

  const welcomeMessage = document.createElement("h1");
  welcomeMessage.textContent = "Welcome to Discussion Portal !";
  welcomeMessage.style.fontSize = "28px";
  welcomeMessage.style.marginBottom = "10px";

  const description = document.createElement("p");
  description.textContent = "Enter a subject and question to get started";
  description.style.marginBottom = "20px";
  description.style.color = "#555";

  const questionForm = document.createElement("div");
  questionForm.style.display = "none";
  mainContent.appendChild(questionForm);

  const subjectInput = document.createElement("input");
  subjectInput.placeholder = "Subject";
  subjectInput.style.width = "100%";
  subjectInput.style.padding = "10px";
  subjectInput.style.marginBottom = "20px";
  subjectInput.style.border = "1px solid #ccc";
  subjectInput.style.borderRadius = "4px";
  questionForm.appendChild(subjectInput);

  const questionTextarea = document.createElement("textarea");
  questionTextarea.placeholder = "Question";
  questionTextarea.style.width = "100%";
  questionTextarea.style.padding = "10px";
  questionTextarea.style.marginBottom = "20px";
  questionTextarea.style.border = "1px solid #ccc";
  questionTextarea.style.borderRadius = "4px";
  questionTextarea.rows = 6;
  questionForm.appendChild(questionTextarea);

  const submitBtn = document.createElement("button");
  submitBtn.textContent = "Submit";
  submitBtn.style.backgroundColor = "#007bff";
  submitBtn.style.color = "white";
  submitBtn.style.border = "none";
  submitBtn.style.padding = "10px 20px";
  submitBtn.style.borderRadius = "4px";
  submitBtn.style.cursor = "pointer";
  questionForm.appendChild(submitBtn);

  const submittedMessage = document.createElement("div");
  submittedMessage.style.display = "none";
  submittedMessage.style.color = "green";
  submittedMessage.style.marginTop = "20px";

  //const submittedText = document.createElement("p");
  //submittedText.textContent = "Your question has been submitted!";
  //submittedMessage.appendChild(submittedText);

  const submittedQuestionContainer = document.createElement("div");
  submittedQuestionContainer.style.marginTop ="40px";
  submittedQuestionContainer.style.display = "block";

  mainContent.appendChild(welcomeMessage);
  mainContent.appendChild(description);
  mainContent.appendChild(questionForm);
  mainContent.appendChild(submittedQuestionContainer);


  container.appendChild(sidebar);
  container.appendChild(mainContent);


  document.body.appendChild(header);
  document.body.appendChild(container);

  function getQuestFromLocalStorage() {
    const questions = localStorage.getItem('questions');
    return questions ? JSON.parse(questions):[];
  }

  function saveQuestiontoLocalStorage(questions) {
    localStorage.setItem('questions', JSON.stringify(questions));
  }

  function renderQuestions() {
    const questions = getQuestFromLocalStorage();
    submittedQuestionContainer.innerHTML = '';

    if(questions.length == 0) {
        const noQuestMessage = document.createElement("p");
        noQuestMessage.textContent = "No questions submitted yet.Be the first to ask one!";
        noQuestMessage.style.fontStyle = "Italic";
        noQuestMessage.style.color = "#888";
        submittedQuestionContainer.appendChild(noQuestMessage);
    }
    else {
      const heading = document.createElement("h2");
      heading.textContent = "Submitted Questions";
      heading.style.marginBottom = "20px";
      submittedQuestionContainer.appendChild(heading);

      questions.forEach(question => {
        const questionDiv = document.createElement("div");
        questionDiv.style.border = "1px solid #ddd";
        questionDiv.style.padding = "15px";
        questionDiv.style.marginBottom = "15px";
        questionDiv.style.borderRadius = "8px";

        const subjectHeading = document.createElement("h3");
        subjectHeading.textContent = question.subject;
        subjectHeading.style.marginTop = "0";

        const questionParagraph = document.createElement("p");
        questionParagraph.textContent = question.question;

        questions.forEach(question => {
          const questionDiv = document.createElement("div");
          questionDiv.style.border = "1px solid #ddd";
          questionDiv.style.padding = "15px";
          questionDiv.style.marginBottom = "15px";
          questionDiv.style.borderRadius = "8px";

          const subjectHeading = document.createElement("h3");
          subjectHeading.textContent = question.subject;
          subjectHeading.style.marginTop = "0";

          const questionParagraph = document.createElement("p");
          questionParagraph.textContent = question.question;

          // ADD THIS DELETE BUTTON
          const deleteBtn = document.createElement("button");
          deleteBtn.textContent = "Delete";
          deleteBtn.style.backgroundColor = "#dc3545";
          deleteBtn.style.color = "white";
          deleteBtn.style.border = "none";
          deleteBtn.style.padding = "8px 16px";
          deleteBtn.style.borderRadius = "4px";
          deleteBtn.style.cursor = "pointer";
          deleteBtn.style.marginTop = "10px";
          deleteBtn.dataset.id = question.id; // Store the question ID

          deleteBtn.addEventListener("click", () => {
            const questions = getQuestFromLocalStorage();
            const filteredQuestions = questions.filter(q => q.id !== question.id);
            saveQuestiontoLocalStorage(filteredQuestions);
            renderQuestions();
          });

          questionDiv.appendChild(subjectHeading);
          questionDiv.appendChild(questionParagraph);
          questionDiv.appendChild(deleteBtn); // Add delete button to the card
          submittedQuestionContainer.appendChild(questionDiv);
        });

        questionDiv.appendChild(subjectHeading);
        questionDiv.appendChild(questionParagraph);
        submittedQuestionContainer.appendChild(questionDiv);
      });
    }
  }

  newQuestionBtn.addEventListener("click", () => {
    questionForm.style.display = "block"; 
    welcomeMessage.style.display = "block";
    description.style.display = "block";

    submittedQuestionContainer.style.display = "block";
  });
  submitBtn.addEventListener("click", () => {
    const subject = subjectInput.value.trim();
    const question = questionTextarea.value.trim();

    if (subjectInput.value.trim() === "" || questionTextarea.value.trim() === "") {
      alert("Please fill out both the Subject and Question fields!");
      return;
    }

    const newQuestion = {
      id: Date.now(),
      subject: subject,
      question: question
    };

    const questions = getQuestFromLocalStorage();
    questions.push(newQuestion);
    saveQuestiontoLocalStorage(questions);

    //Reset UI
    subjectInput.value = '';
    questionTextarea.value = '';
    questionForm.style.display = "none";
    welcomeMessage.style.display = "block";
    description.style.display = "block";

    submittedQuestionContainer.style.display = "block";

    submittedMessage.style.display ="none";
    questionForm.style.display = "none";
    subjectInput.value = '';
    questionTextarea.value = ''; 

    renderQuestions();
  });

  clearQuestionBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to delete all questions?")) {
      localStorage.removeItem('questions');
      renderQuestions();
    }
  });

  searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const questions = getQuestFromLocalStorage();
    submittedQuestionContainer.innerHTML = '';

    if (searchTerm === "") {
      // If search is empty, show all questions
      renderQuestions();
      return;
    }

    // Filter questions matching the search term
    const filteredQuestions = questions.filter(question => 
      question.subject.toLowerCase().includes(searchTerm) || 
      question.question.toLowerCase().includes(searchTerm)
    );

    if (filteredQuestions.length === 0) {
      const noResultMessage = document.createElement("p");
      noResultMessage.textContent = "No questions found matching your search.";
      noResultMessage.style.fontStyle = "Italic";
      noResultMessage.style.color = "#888";
      submittedQuestionContainer.appendChild(noResultMessage);
    } else {
      const heading = document.createElement("h2");
      heading.textContent = "Search Results";
      heading.style.marginBottom = "20px";
      submittedQuestionContainer.appendChild(heading);

      filteredQuestions.forEach(question => {
        const questionDiv = document.createElement("div");
        questionDiv.style.border = "1px solid #ddd";
        questionDiv.style.padding = "15px";
        questionDiv.style.marginBottom = "15px";
        questionDiv.style.borderRadius = "8px";

        const subjectHeading = document.createElement("h3");
        subjectHeading.textContent = question.subject;
        subjectHeading.style.marginTop = "0";

        const questionParagraph = document.createElement("p");
        questionParagraph.textContent = question.question;

        questionDiv.appendChild(subjectHeading);
        questionDiv.appendChild(questionParagraph);
        submittedQuestionContainer.appendChild(questionDiv);
      });
    }
  });

  questionForm.appendChild(subjectInput);
  questionForm.appendChild(questionTextarea);
  questionForm.appendChild(submitBtn);

  renderQuestions();
}
createDiscussionPortal();