document.addEventListener('DOMContentLoaded',() => {
    //Dom elements
    const newQuestionBtn = document.getElementById('new-question-btn');
    const searchBox = document.getElementById('search-box');
    const questionListContainer = document.getElementById('question-list');
    const rightPane = document.getElementById('right-pane');

    //Data structure to store questions
    let questions = JSON.parse(localStorage.getItem('questions')) || [];
    let currentQuestionId = null;

    //--Core Functions---
    
    //Function to render the question list
    const renderQuestionList = (filteredQuestions = questions) => {
        questionListContainer.innerHTML = '';
        if(filteredQuestions.length === 0) {
            questionListContainer.innerHTML ='<p style="text-align: center; margin-top: 20px;">No questions found.</p>';
        }
        else {
            filteredQuestions.forEach(question => {
                const li = document.createElement('li');
                li.className = 'question-item';
                li.setAttribute('data-id',question.id);
                li.innerHTML = `
                    <h3>${question.subject}</h3>
                    <p>${question.questionBody.substring(0, 50)}...</p>
                `;
                li.addEventListener('click', () => viewQuestion(question.id));
                questionListContainer.appendChild(li);
            });
        }
    };

    //Function to render the new question form in the right pane
    const renderNewQuestionForm = () => {
        rightPane.innerHTML = `
            <div id="welcome-message" class="welcome-message">
                <h2>Welcome to Discussion Portal!</h2>
                <p>Enter a subject and question to get started.</p>
            </div>
            <div id="question-form-section" class="form-section">
                <form id="question-form">
                    <label for="subject">Subject</label>
                    <input type="text" id="subject" name="subject" required>
                    <label for="question-body">Question</label>
                    <textarea id="question-body" name="question-body" required></textarea>
                    <button type="submit">Submit</button>
                </form>
            </div>
        `;
        document.getElementById('question-form').addEventListener('submit',handleNewQuestionSubmit);
    };

    //Function to handle the submission of a new question
    const handleNewQuestionSubmit = (e) => {
        e.preventDefault();
        const subject = document.getElementById('subject').value;
        const questionBody = document.getElementById('question-body').value;

        const newQuestion = {
            id: Date.now(), //Simple unique ID
            subject,
            questionBody,
            responses: []
        };
        questions.push(newQuestion);
        localStorage.setItem('questions', JSON.stringify(questions));
        renderQuestionList();
        renderNewQuestionForm();
    };

    // Function to view a specific question
    const viewQuestion = (id) => {
        currentQuestionId = id;
        const question = questions.find(q => q.id === id);
        if(!question) return;
        rightPane.innerHTML = `
            <div class="view-question-section">
                <div class="question-display">
                    <h2>${question.subject}</h2>
                    <p>${question.questionBody}</p>
                    <button id="resolve-btn">Resolve</button>
                </div>
                <div class="responses-section">
                    <h3>Responses</h3>
                    <ul id="response-list" class="response-list">
                        ${question.responses.map(res => `
                            <li class="response-item">
                                <strong>${res.name}:</strong>
                                ${res.comment}
                            </li>
                        `).join('')}
                    </ul>
                </div>
                <div class="add-response-form form-section">
                    <h4>Add Response</h4>
                    <form id="response-form">
                        <label for="response-name">Name</label>
                        <input type="text" id="response-name" name="response-name" required>
                        <label for="response-comment">Comment</label>
                        <textarea id="response-comment" name="response-comment" required></textarea>
                        <button type="submit">Submit</button>
                    </form>
                </div>
            </div>
        `;
        document.getElementById('resolve-btn').addEventListener('click', resolveQuestion);
        document.getElementById('response-form').addEventListener('submit', handleResponseSubmit);
    };

    //Function to handle response submission
    const handleResponseSubmit = (e) => {
        e.preventDefault();
        const name = document.getElementById('response-name').value;
        const comment = document.getElementById('response-comment').value;

        const questionIndex = questions.findIndex(q => q.id === currentQuestionId);
        if(questionIndex !== -1) {
            questions[questionIndex].responses.push({ name, comment });
            localStorage.setItem('questions', JSON.stringify(questions));
            viewQuestion(currentQuestionId);   //Re-ender the view
        }
    };
    //Function to handle question resolution
    const resolveQuestion = () => {
        questions = questions.filter(q => q.id !== currentQuestionId);
        localStorage.setItem('questions', JSON.stringify(questions));
        currentQuestionId = null;
        renderQuestionList();
        renderNewQuestionForm();
    };
    //Function to handle search/filtering
    const handleSearch = () => {
        const searchTerm = searchBox.value.toLowerCase();
        if(searchTerm === '') {
            renderQuestionList();
            return;
        }
        else {
            const filtered = questions.filter(q => 
                q.subject.toLowerCase().includes(searchTerm) || 
                q.questionBody.toLowerCase().includes(searchTerm)
            );
            renderQuestionList(filtered);
        }
    };
    //---Event Listeners---
    //Initial setup
    renderQuestionList();
    renderNewQuestionForm();
    searchBox.addEventListener('input', handleSearch);
    newQuestionBtn.addEventListener('click', renderNewQuestionForm);
});