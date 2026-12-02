const startButton = document.getElementById('start-btn');
const startScreen = document.getElementById('start-screen');
const categoryContainer = document.getElementById('category-container');
const questionContainer = document.getElementById('question-container');
const summaryScreen = document.getElementById('summary-screen');
const questionElement = document.getElementById('question');
const answerButtonsElement = document.getElementById('answer-buttons');
const skipButton = document.getElementById('skip-btn');
const homeButton = document.getElementById('home-btn');
const categoryBadge = document.getElementById('categoryBadge');
const progressCounter = document.getElementById('progress-counter');

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let currentCategory = '';
let outcomes = [];

startButton.addEventListener('click', startGame);
skipButton.addEventListener('click', skipQuestion);
homeButton.addEventListener('click', goHome);

function shuffleArray(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function getCategoryQuestions(category, roundSize = 10) {
    const storageKey = `mindkraft_seen_quiz_${category}`;
    let seenIndices = JSON.parse(localStorage.getItem(storageKey)) || [];
    const categoryPool = questions[category];

    let available = categoryPool
        .map((q, index) => ({ ...q, originalIndex: index }))
        .filter(q => !seenIndices.includes(q.originalIndex));

    if (available.length < roundSize) {
        seenIndices = [];
        available = categoryPool.map((q, index) => ({ ...q, originalIndex: index }));
    }

    return shuffleArray(available).slice(0, roundSize);
}

function markQuestionAsSeen(category, originalIndex) {
    const storageKey = `mindkraft_seen_quiz_${category}`;
    let seenIndices = JSON.parse(localStorage.getItem(storageKey)) || [];
    if (!seenIndices.includes(originalIndex)) {
        seenIndices.push(originalIndex);
        localStorage.setItem(storageKey, JSON.stringify(seenIndices));
    }
}

function startGame() {
    startScreen.classList.add('hide');
    categoryContainer.classList.remove('hide');
    progressCounter.innerText = 'PICK ARENA';
}

function selectCategory(category) {
    currentCategory = category;
    categoryContainer.classList.add('hide');
    summaryScreen.classList.add('hide');
    questionContainer.classList.remove('hide');

    categoryBadge.innerText = `TRIVIA • ${category.toUpperCase()}`;
    shuffledQuestions = getCategoryQuestions(category, 10);
    outcomes = new Array(shuffledQuestions.length).fill('skipped');
    currentQuestionIndex = 0;
    setNextQuestion();
}

function setNextQuestion() {
    resetState();
    const currentQ = shuffledQuestions[currentQuestionIndex];
    markQuestionAsSeen(currentCategory, currentQ.originalIndex);

    const num = String(currentQuestionIndex + 1).padStart(2, '0');
    const total = String(shuffledQuestions.length).padStart(2, '0');
    progressCounter.innerText = `${num} / ${total}`;

    showQuestion(currentQ);
}

function showQuestion(question) {
    questionElement.innerText = question.question;
    const shuffledAnswers = shuffleArray(question.answers);
    shuffledAnswers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function resetState() {
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(e) {
    const selectedButton = e.target;
    const isCorrect = Boolean(selectedButton.dataset.correct);
    outcomes[currentQuestionIndex] = isCorrect ? 'correct' : 'wrong';

    setStatusClass(selectedButton, isCorrect);
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        setStatusClass(button, Boolean(button.dataset.correct));
        if (button !== selectedButton && !button.dataset.correct) {
            button.style.opacity = '0.45';
        }
    });

    setTimeout(() => {
        if (shuffledQuestions.length > currentQuestionIndex + 1) {
            currentQuestionIndex++;
            setNextQuestion();
        } else {
            showSummary();
        }
    }, 1050);
}

function setStatusClass(element, correct) {
    element.classList.remove('correct', 'wrong');
    if (correct) {
        element.classList.add('correct');
    } else {
        element.classList.add('wrong');
    }
}

function skipQuestion() {
    outcomes[currentQuestionIndex] = 'skipped';
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        currentQuestionIndex++;
        setNextQuestion();
    } else {
        showSummary();
    }
}

function goHome() {
    questionContainer.classList.add('hide');
    summaryScreen.classList.add('hide');
    startScreen.classList.add('hide');
    categoryContainer.classList.remove('hide');
    categoryBadge.innerText = 'MINDKRAFT • TRIVIA';
    progressCounter.innerText = 'PICK ARENA';
}

function showSummary() {
    questionContainer.classList.add('hide');
    summaryScreen.classList.remove('hide');
    progressCounter.innerText = 'SCORECARD';

    const correctCount = outcomes.filter(o => o === 'correct').length;
    const wrongCount = outcomes.filter(o => o === 'wrong').length;
    const skippedCount = outcomes.filter(o => o === 'skipped').length;
    const total = shuffledQuestions.length;
    const accuracy = Math.round((correctCount / total) * 100);

    document.getElementById('scoreBig').innerText = correctCount;
    document.getElementById('scoreTotal').innerText = `/ ${total}`;
    document.getElementById('pointsEarned').innerText = `+${correctCount * 100}`;
    document.getElementById('statCorrect').innerText = correctCount;
    document.getElementById('statWrong').innerText = wrongCount;
    document.getElementById('statSkipped').innerText = skippedCount;

    // Dynamic rank label & accent color
    const rankBadge = document.getElementById('rankBadge');
    const pointsNum = document.getElementById('pointsEarned');
    const pointsPill = document.querySelector('.points-pill');
    let accent = '#38bdf8';
    let rankText = 'SOLID RUN';

    if (accuracy >= 80) {
        accent = '#34d399';
        rankText = 'TRIVIA ACE';
    } else if (accuracy >= 50) {
        accent = '#38bdf8';
        rankText = 'SOLID RUN';
    } else {
        accent = '#fbbf24';
        rankText = 'WARMING UP';
    }

    rankBadge.innerText = rankText;
    rankBadge.style.color = accent;
    pointsNum.style.color = accent;
    pointsPill.style.borderColor = `${accent}40`;
    pointsPill.style.background = `${accent}1A`;

    // Animate segmented horizontal bar
    const barCorrect = document.getElementById('barCorrect');
    const barWrong = document.getElementById('barWrong');
    const barSkipped = document.getElementById('barSkipped');
    barCorrect.style.width = '0%';
    barWrong.style.width = '0%';
    barSkipped.style.width = '0%';

    requestAnimationFrame(() => {
        barCorrect.style.width = `${(correctCount / total) * 100}%`;
        barWrong.style.width = `${(wrongCount / total) * 100}%`;
        barSkipped.style.width = `${(skippedCount / total) * 100}%`;
    });

    // Render Q1 - Q10 timeline nodes
    const timelineEl = document.getElementById('timelineDots');
    timelineEl.innerHTML = '';
    outcomes.forEach((status, idx) => {
        const node = document.createElement('div');
        node.className = `q-node ${status}`;
        node.innerText = idx + 1;
        node.title = `Question ${idx + 1}: ${status.toUpperCase()}`;
        timelineEl.appendChild(node);
    });
}

const questions = {
    tech: [
        // From script2(1).js
        {
            "question": "What is the full form of HTTP?",
            "answers": [
                { "text": "HighText Transfer Protocol", "correct": false },
                { "text": "HyperText Transmission Protocol", "correct": false },
                { "text": "HyperText Transport Protocol", "correct": false },
                { "text": "HyperText Transfer Protocol", "correct": true }
            ]
        },
        {
            "question": "Which company developed the Windows operating system?",
            "answers": [
                { "text": "Apple", "correct": false },
                { "text": "Microsoft", "correct": true },
                { "text": "Google", "correct": false },
                { "text": "IBM", "correct": false }
            ]
        },
        {
            "question": "What does HTML stand for?",
            "answers": [
                { "text": "HyperText Markup Language", "correct": true },
                { "text": "HighText Markup Language", "correct": false },
                { "text": "HyperText Multiple Language", "correct": false },
                { "text": "HyperText Management Language", "correct": false }
            ]
        },
        {
            "question": "Which programming language is primarily used for web development?",
            "answers": [
                { "text": "Python", "correct": false },
                { "text": "JavaScript", "correct": true },
                { "text": "Java", "correct": false },
                { "text": "C++", "correct": false }
            ]
        },
        {
            "question": "What is the main function of an Operating System?",
            "answers": [
                { "text": "File Management", "correct": false },
                { "text": "Network Management", "correct": false },
                { "text": "Memory Management", "correct": false },
                { "text": "All of the Above", "correct": true }
            ]
        },
        {
            "question": "Which database management system is open-source and widely used?",
            "answers": [
                { "text": "MySQL", "correct": true },
                { "text": "Oracle", "correct": false },
                { "text": "Microsoft SQL Server", "correct": false },
                { "text": "PostgreSQL", "correct": false }
            ]
        },
        {
            "question": "Which language is known as the mother of all programming languages?",
            "answers": [
                { "text": "C", "correct": true },
                { "text": "Python", "correct": false },
                { "text": "Java", "correct": false },
                { "text": "Assembly", "correct": false }
            ]
        },
        {
            "question": "What is the purpose of a firewall in networking?",
            "answers": [
                { "text": "To speed up internet connection", "correct": false },
                { "text": "To filter incoming and outgoing traffic", "correct": true },
                { "text": "To store data", "correct": false },
                { "text": "To create network connections", "correct": false }
            ]
        },
        {
            "question": "Which technology is used to create virtual private networks (VPNs)?",
            "answers": [
                { "text": "Encryption", "correct": true },
                { "text": "Virtualization", "correct": false },
                { "text": "Subnetting", "correct": false },
                { "text": "All of the Above", "correct": false }
            ]
        },
        {
            "question": "What does 'API' stand for?",
            "answers": [
                { "text": "Application Programming Interface", "correct": true },
                { "text": "Advanced Programming Interface", "correct": false },
                { "text": "Application Process Integration", "correct": false },
                { "text": "Advanced Process Integration", "correct": false }
            ]
        },
        {
            "question": "Which programming language is known for its use in statistical analysis and data visualization?",
            "answers": [
                { "text": "R", "correct": true },
                { "text": "JavaScript", "correct": false },
                { "text": "C#", "correct": false },
                { "text": "Swift", "correct": false }
            ]
        },
        {
            "question": "What is the purpose of a compiler?",
            "answers": [
                { "text": "To execute programs", "correct": false },
                { "text": "To translate code from high-level to machine code", "correct": true },
                { "text": "To manage memory", "correct": false },
                { "text": "To handle user inputs", "correct": false }
            ]
        },
        {
            "question": "Which company is known for its search engine 'Bing'?",
            "answers": [
                { "text": "Google", "correct": false },
                { "text": "Yahoo", "correct": false },
                { "text": "Microsoft", "correct": true },
                { "text": "IBM", "correct": false }
            ]
        },
        {
            "question": "What does 'SSD' stand for in computing?",
            "answers": [
                { "text": "Solid State Drive", "correct": true },
                { "text": "Standard Storage Device", "correct": false },
                { "text": "Solid State Disk", "correct": false },
                { "text": "Standard Storage Disk", "correct": false }
            ]
        },
        {
            "question": "Which of the following is a web server?",
            "answers": [
                { "text": "Apache", "correct": true },
                { "text": "MySQL", "correct": false },
                { "text": "PHP", "correct": false },
                { "text": "CSS", "correct": false }
            ]
        },

        // From script2(2).js
        {
            "question": "Who is the co-founder of Microsoft?",
            "answers": [
                { "text": "Steve Jobs", "correct": false },
                { "text": "Bill Gates", "correct": true },
                { "text": "Larry Page", "correct": false },
                { "text": "Mark Zuckerberg", "correct": false }
            ]
        },
        {
            "question": "Which company developed the popular web browser 'Chrome'?",
            "answers": [
                { "text": "Mozilla", "correct": false },
                { "text": "Google", "correct": true },
                { "text": "Microsoft", "correct": false },
                { "text": "Apple", "correct": false }
            ]
        },
        {
            "question": "What is the primary programming language used for iOS app development?",
            "answers": [
                { "text": "Swift", "correct": true },
                { "text": "Java", "correct": false },
                { "text": "C#", "correct": false },
                { "text": "Python", "correct": false }
            ]
        },
        {
            "question": "Which company is known for its electric vehicles and renewable energy solutions?",
            "answers": [
                { "text": "Tesla", "correct": true },
                { "text": "Nissan", "correct": false },
                { "text": "Ford", "correct": false },
                { "text": "General Motors", "correct": false }
            ]
        },
        {
            "question": "Who is the creator of the Linux operating system?",
            "answers": [
                { "text": "Linus Torvalds", "correct": true },
                { "text": "Richard Stallman", "correct": false },
                { "text": "Ken Thompson", "correct": false },
                { "text": "Dennis Ritchie", "correct": false }
            ]
        },
        {
            "question": "Which company acquired WhatsApp in 2014?",
            "answers": [
                { "text": "Apple", "correct": false },
                { "text": "Google", "correct": false },
                { "text": "Facebook", "correct": true },
                { "text": "Microsoft", "correct": false }
            ]
        },
        {
            "question": "Which company is known for its 'Azure' cloud computing platform?",
            "answers": [
                { "text": "Amazon", "correct": false },
                { "text": "Google", "correct": false },
                { "text": "Microsoft", "correct": true },
                { "text": "IBM", "correct": false }
            ]
        },
        {
            "question": "What technology company is known for the development of the 'HoloLens'?",
            "answers": [
                { "text": "Sony", "correct": false },
                { "text": "Microsoft", "correct": true },
                { "text": "Google", "correct": false },
                { "text": "Apple", "correct": false }
            ]
        },
        {
            "question": "Who co-founded the tech company 'Apple Inc.' alongside Steve Jobs?",
            "answers": [
                { "text": "Steve Wozniak", "correct": true },
                { "text": "Tim Cook", "correct": false },
                { "text": "Ron Wayne", "correct": false },
                { "text": "John Sculley", "correct": false }
            ]
        },
        {
            "question": "Which technology company is known for its open-source operating system 'Ubuntu'?",
            "answers": [
                { "text": "Canonical Ltd.", "correct": true },
                { "text": "Red Hat", "correct": false },
                { "text": "Debian", "correct": false },
                { "text": "SUSE", "correct": false }
            ]
        },
        {
            "question": "Who is the founder of the online retail giant 'Amazon'?",
            "answers": [
                { "text": "Jeff Bezos", "correct": true },
                { "text": "Elon Musk", "correct": false },
                { "text": "Mark Zuckerberg", "correct": false },
                { "text": "Larry Page", "correct": false }
            ]
        },
        {
            "question": "Who developed the programming language 'JavaScript'?",
            "answers": [
                { "text": "Brendan Eich", "correct": true },
                { "text": "James Gosling", "correct": false },
                { "text": "Guido van Rossum", "correct": false },
                { "text": "Tim Berners-Lee", "correct": false }
            ]
        },
        {
            "question": "Which tech company is known for its programming language 'Go'?",
            "answers": [
                { "text": "Google", "correct": true },
                { "text": "Microsoft", "correct": false },
                { "text": "Facebook", "correct": false },
                { "text": "IBM", "correct": false }
            ]
        },
        {
            "question": "Who is the CEO of Tesla, Inc.?",
            "answers": [
                { "text": "Jeff Bezos", "correct": false },
                { "text": "Elon Musk", "correct": true },
                { "text": "Tim Cook", "correct": false },
                { "text": "Mark Zuckerberg", "correct": false }
            ]
        },
        {
            "question": "Which technology company created the virtual reality headset 'Oculus Rift'?",
            "answers": [
                { "text": "Oculus VR", "correct": true },
                { "text": "HTC", "correct": false },
                { "text": "Sony", "correct": false },
                { "text": "Samsung", "correct": false }
            ]
        }
    ],

    entertainment: [
        // From script2(1).js
        {
            "question": "Which actor played Harry Potter in the movie series?",
            "answers": [
                { "text": "Rupert Grint", "correct": false },
                { "text": "Daniel Radcliffe", "correct": true },
                { "text": "Tom Felton", "correct": false },
                { "text": "Elijah Wood", "correct": false }
            ]
        },
        {
            "question": "Which film studio is responsible for the production and distribution of the Pirates of the Caribbean series?",
            "answers": [
                { "text": "Universal Pictures", "correct": false },
                { "text": "Paramount Pictures", "correct": false },
                { "text": "Warner Bros.", "correct": false },
                { "text": "Walt Disney Pictures", "correct": true }
            ]
        },
        {
            "question": "Which animated movie features a talking snowman named Olaf?",
            "answers": [
                { "text": "Frozen", "correct": true },
                { "text": "Tangled", "correct": false },
                { "text": "Moana", "correct": false },
                { "text": "Brave", "correct": false }
            ]
        },
        {
            "question": "Which actress played the role of 'Poo' in Kabhi Khushi Kabhie Gham?",
            "answers": [
                { "text": "Kareena Kapoor", "correct": true },
                { "text": "Kajol", "correct": false },
                { "text": "Rani Mukerji", "correct": false },
                { "text": "Preity Zinta", "correct": false }
            ]
        },
        {
            "question": "In which movie does the character Simba appear?",
            "answers": [
                { "text": "Frozen", "correct": false },
                { "text": "Mulan", "correct": false },
                { "text": "The Lion King", "correct": true },
                { "text": "Zootopia", "correct": false }
            ]
        },
        {
            "question": "Which Indian movie features the famous train chase scene in Rajasthan?",
            "answers": [
                { "text": "Sholay", "correct": true },
                { "text": "Lagaan", "correct": false },
                { "text": "Chennai Express", "correct": false },
                { "text": "Dil Se", "correct": false }
            ]
        },
        {
            "question": "Which movie is Annabelle a prequel to?",
            "answers": [
                { "text": "The Conjuring", "correct": true },
                { "text": "Insidious", "correct": false },
                { "text": "The Exorcist", "correct": false },
                { "text": "The Nun", "correct": false }
            ]
        },
        {
            "question": "In 3 Idiots, which character famously delivers a speech using a mixture of Hindi and English in a comedic style?",
            "answers": [
                { "text": "Rancho", "correct": false },
                { "text": "Chatur", "correct": true },
                { "text": "Raju", "correct": false },
                { "text": "Farhan", "correct": false }
            ]
        },
        {
            "question": "Which movie is about a group of friends reflecting on their college life?",
            "answers": [
                { "text": "3 Idiots", "correct": false },
                { "text": "Chhichhore", "correct": true },
                { "text": "Zindagi Na Milegi Dobara", "correct": false },
                { "text": "Dil Chahta Hai", "correct": false }
            ]
        },
        {
            "question": "Which Hindi movie is about a rebellious daughter and her father, set during the independence movement?",
            "answers": [
                { "text": "Lagaan", "correct": true },
                { "text": "Swades", "correct": false },
                { "text": "Jodhaa Akbar", "correct": false },
                { "text": "Mangal Pandey", "correct": false }
            ]
        },
        {
            "question": "What is the name of the town where the events of Stree take place?",
            "answers": [
                { "text": "Chanderi", "correct": true },
                { "text": "Bhopal", "correct": false },
                { "text": "Indore", "correct": false },
                { "text": "Jabalpur", "correct": false }
            ]
        },
        {
            "question": "Which Hindi movie is about an inspiring teacher and a dyslexic student?",
            "answers": [
                { "text": "Taare Zameen Par", "correct": true },
                { "text": "Chak De! India", "correct": false },
                { "text": "Lagaan", "correct": false },
                { "text": "3 Idiots", "correct": false }
            ]
        },
        {
            "question": "Which movie is based on the life of India's former cricket captain MS Dhoni?",
            "answers": [
                { "text": "MS Dhoni: The Untold Story", "correct": true },
                { "text": "Lagaan", "correct": false },
                { "text": "Chak De! India", "correct": false },
                { "text": "Dangal", "correct": false }
            ]
        },
        {
            "question": "Which Bengali detective film features the young Mukul and a treasure hunt in Rajasthan?",
            "answers": [
                { "text": "Joi Baba Felunath", "correct": false },
                { "text": "Aranyer Din Ratri", "correct": false },
                { "text": "Sonar Kella", "correct": true },
                { "text": "Gupi Gayen Bagha Bayen", "correct": false }
            ]
        },
        {
            "question": "Who directed the film Gupi Gayen Bagha Bayen?",
            "answers": [
                { "text": "Ritwik Ghatak", "correct": false },
                { "text": "Mrinal Sen", "correct": false },
                { "text": "Aparna Sen", "correct": false },
                { "text": "Satyajit Ray", "correct": true }
            ]
        },

        // From script2(2).js
        {
            "question": "What historical event does 'Mangal Pandey: The Rising' revolve around?",
            "answers": [
                { "text": "The First War of Indian Independence", "correct": true },
                { "text": "The partition of India", "correct": false },
                { "text": "The construction of the Taj Mahal", "correct": false },
                { "text": "The Indian Rebellion of 1857", "correct": false }
            ]
        },
        {
            "question": "Who played the role of the iconic villain Gabbar Singh in Sholay?",
            "answers": [
                { "text": "Amjad Khan", "correct": true },
                { "text": "Amrish Puri", "correct": false },
                { "text": "Pran", "correct": false },
                { "text": "Prem Chopra", "correct": false }
            ]
        },
        {
            "question": "Which 1957 Hindi film is about a poor farmer who turns into a bandit to protect his village from dacoits?",
            "answers": [
                { "text": "Mother India", "correct": true },
                { "text": "Do Bigha Zamin", "correct": false },
                { "text": "Ganga Jamuna", "correct": false },
                { "text": "Naya Daur", "correct": false }
            ]
        },
        {
            "question": "Which movie features the famous dialogue 'Kitne aadmi the?'",
            "answers": [
                { "text": "Sholay", "correct": true },
                { "text": "Deewaar", "correct": false },
                { "text": "Zanjeer", "correct": false },
                { "text": "Mother India", "correct": false }
            ]
        },
        {
            "question": "Who directed the Hindi film Sholay?",
            "answers": [
                { "text": "Yash Chopra", "correct": false },
                { "text": "Ramesh Sippy", "correct": true },
                { "text": "Raj Kapoor", "correct": false },
                { "text": "Subhash Ghai", "correct": false }
            ]
        },
        {
            "question": "In the movie Mughal-E-Azam, who played the role of Emperor Akbar?",
            "answers": [
                { "text": "Dilip Kumar", "correct": false },
                { "text": "Ashok Kumar", "correct": false },
                { "text": "Prithviraj Kapoor", "correct": true },
                { "text": "Raj Kapoor", "correct": false }
            ]
        },
        {
            "question": "Which Bengali film directed by Satyajit Ray is based on the short story 'Samapti' by Rabindranath Tagore?",
            "answers": [
                { "text": "Charulata", "correct": false },
                { "text": "Teen Kanya", "correct": true },
                { "text": "Jalsaghar", "correct": false },
                { "text": "Aparajito", "correct": false }
            ]
        },
        {
            "question": "Who directed the cult classic Bengali film Pather Panchali, which is part of the Apu Trilogy?",
            "answers": [
                { "text": "Rituparno Ghosh", "correct": false },
                { "text": "Mrinal Sen", "correct": false },
                { "text": "Satyajit Ray", "correct": true },
                { "text": "Buddhadeb Dasgupta", "correct": false }
            ]
        },
        {
            "question": "Who played the title song of Pather Panchali?",
            "answers": [
                { "text": "Ravi Shankar", "correct": true },
                { "text": "Satyajit Ray", "correct": false },
                { "text": "Hemanta Mukherjee", "correct": false },
                { "text": "Salil Chowdhury", "correct": false }
            ]
        },
        {
            "question": "Which film features Uttam Kumar in the role of a detective named Byomkesh Bakshi?",
            "answers": [
                { "text": "Chiriakhana", "correct": true },
                { "text": "Baishe Srabon", "correct": false },
                { "text": "Sonar Kella", "correct": false },
                { "text": "Goopy Gyne Bagha Byne", "correct": false }
            ]
        },
        {
            "question": "What is the profession of the lead character in the movie Dwitiyo Purush, a sequel to Baishe Srabon?",
            "answers": [
                { "text": "Police Officer", "correct": true },
                { "text": "Journalist", "correct": false },
                { "text": "Writer", "correct": false },
                { "text": "Doctor", "correct": false }
            ]
        },
        {
            "question": "Which movie tells the story of a young boy who befriends a stranded alien and helps him return home?",
            "answers": [
                { "text": "E.T. the Extra-Terrestrial", "correct": true },
                { "text": "Close Encounters of the Third Kind", "correct": false },
                { "text": "The Iron Giant", "correct": false },
                { "text": "The NeverEnding Story", "correct": false }
            ]
        },
        {
            "question": "Which animated film features a young girl who turns into a red panda whenever she gets excited?",
            "answers": [
                { "text": "Turning Red", "correct": true },
                { "text": "Inside Out", "correct": false },
                { "text": "Moana", "correct": false },
                { "text": "Coco", "correct": false }
            ]
        },
        {
            "question": "In the movie Chupke Chupke, what is the name of the character played by Dharmendra?",
            "answers": [
                { "text": "Professor Parimal Tripathi", "correct": true },
                { "text": "Sukumar Sinha", "correct": false },
                { "text": "Prashant Kumar", "correct": false },
                { "text": "Dr. Anand", "correct": false }
            ]
        },
        {
            "question": "Which movie is based on the story of Netaji Subhas Chandra Bose's disappearance?",
            "answers": [
                { "text": "Shaheed", "correct": false },
                { "text": "Sardar", "correct": false },
                { "text": "Lagaan", "correct": false },
                { "text": "Gumnaami", "correct": true }
            ]
        }
    ],

    sports: [
        // From script2(1).js
        {
            "question": "Which Indian cricketer is known as 'The Little Master'?",
            "answers": [
                { "text": "Sachin Tendulkar", "correct": false },
                { "text": "Kapil Dev", "correct": false },
                { "text": "Sunil Gavaskar", "correct": true },
                { "text": "Virat Kohli", "correct": false }
            ]
        },
        {
            "question": "In which sport did India win its first Olympic gold medal in 1928?",
            "answers": [
                { "text": "Wrestling", "correct": false },
                { "text": "Field Hockey", "correct": true },
                { "text": "Shooting", "correct": false },
                { "text": "Boxing", "correct": false }
            ]
        },
        {
            "question": "Who is the Indian footballer known for his role as captain of the national team?",
            "answers": [
                { "text": "Sunil Chhetri", "correct": true },
                { "text": "Baichung Bhutia", "correct": false },
                { "text": "I.M. Vijayan", "correct": false },
                { "text": "Jeje Lalpekhlua", "correct": false }
            ]
        },
        {
            "question": "Which Indian boxer is known for winning a bronze medal at the 2012 Olympics?",
            "answers": [
                { "text": "Mary Kom", "correct": true },
                { "text": "Vijender Singh", "correct": false },
                { "text": "Devendro Singh", "correct": false },
                { "text": "Amit Panghal", "correct": false }
            ]
        },
        {
            "question": "Which Indian athlete won a gold medal in shooting at the 2008 Olympics?",
            "answers": [
                { "text": "Rajyavardhan Singh Rathore", "correct": false },
                { "text": "Shooting World Cup", "correct": false },
                { "text": "Abhinav Bindra", "correct": true },
                { "text": "Vijender Singh", "correct": false }
            ]
        },
        {
            "question": "Which Indian sportsperson is known as 'The Flying Sikh'?",
            "answers": [
                { "text": "P.T. Usha", "correct": false },
                { "text": "Milkha Singh", "correct": true },
                { "text": "Baba Amte", "correct": false },
                { "text": "K.D. Jadhav", "correct": false }
            ]
        },
        {
            "question": "Which Indian tennis player has won multiple Grand Slam titles in doubles?",
            "answers": [
                { "text": "Mahesh Bhupathi", "correct": false },
                { "text": "Sania Mirza", "correct": false },
                { "text": "Rohan Bopanna", "correct": false },
                { "text": "Leander Paes", "correct": true }
            ]
        },
        {
            "question": "Who is the first Indian woman to win an individual Olympic medal?",
            "answers": [
                { "text": "K.D. Jadhav", "correct": false },
                { "text": "P.T. Usha", "correct": false },
                { "text": "Karnam Malleswari", "correct": true },
                { "text": "Sania Mirza", "correct": false }
            ]
        },
        {
            "question": "Which cricket team did India defeat to win the 2011 ICC Cricket World Cup?",
            "answers": [
                { "text": "Australia", "correct": false },
                { "text": "Pakistan", "correct": false },
                { "text": "Sri Lanka", "correct": true },
                { "text": "England", "correct": false }
            ]
        },
        {
            "question": "Which Indian sportsperson is known for their achievements in the sport of archery?",
            "answers": [
                { "text": "Deepika Kumari", "correct": true },
                { "text": "Anjum Chopra", "correct": false },
                { "text": "Dipa Karmakar", "correct": false },
                { "text": "Gagan Narang", "correct": false }
            ]
        },
        {
            "question": "Which sport is associated with the Ranji Trophy in India?",
            "answers": [
                { "text": "Cricket", "correct": true },
                { "text": "Football", "correct": false },
                { "text": "Hockey", "correct": false },
                { "text": "Badminton", "correct": false }
            ]
        },
        {
            "question": "Which sport is associated with the term 'Slam Dunk'?",
            "answers": [
                { "text": "Football", "correct": false },
                { "text": "Cricket", "correct": false },
                { "text": "Basketball", "correct": true },
                { "text": "Volleyball", "correct": false }
            ]
        },
        {
            "question": "Which country hosted the 2016 Summer Olympics?",
            "answers": [
                { "text": "Brazil", "correct": true },
                { "text": "China", "correct": false },
                { "text": "United Kingdom", "correct": false },
                { "text": "United States", "correct": false }
            ]
        },
        {
            "question": "Which sport did P.T. Usha excel in?",
            "answers": [
                { "text": "Athletics", "correct": true },
                { "text": "Hockey", "correct": false },
                { "text": "Wrestling", "correct": false },
                { "text": "Badminton", "correct": false }
            ]
        },
        {
            "question": "Who won the FIFA World Cup in 2014?",
            "answers": [
                { "text": "Argentina", "correct": false },
                { "text": "Brazil", "correct": false },
                { "text": "Germany", "correct": true },
                { "text": "Spain", "correct": false }
            ]
        },

        // From script2(2).js
        {
            "question": "Which tennis player is known as 'The Swiss Maestro'?",
            "answers": [
                { "text": "Novak Djokovic", "correct": false },
                { "text": "Roger Federer", "correct": true },
                { "text": "Rafael Nadal", "correct": false },
                { "text": "Andy Murray", "correct": false }
            ]
        },
        {
            "question": "Who is the first Indian cricketer to score a double century in ODIs?",
            "answers": [
                { "text": "Sachin Tendulkar", "correct": true },
                { "text": "Virat Kohli", "correct": false },
                { "text": "MS Dhoni", "correct": false },
                { "text": "Rohit Sharma", "correct": false }
            ]
        },
        {
            "question": "In which year did India win its first Hockey World Cup?",
            "answers": [
                { "text": "1971", "correct": false },
                { "text": "1975", "correct": true },
                { "text": "1980", "correct": false },
                { "text": "1983", "correct": false }
            ]
        },
        {
            "question": "Which team won the UEFA Champions League in 2020?",
            "answers": [
                { "text": "Bayern Munich", "correct": true },
                { "text": "Liverpool", "correct": false },
                { "text": "Barcelona", "correct": false },
                { "text": "Real Madrid", "correct": false }
            ]
        },
        {
            "question": "Who is the highest goal-scorer in men's international football?",
            "answers": [
                { "text": "Lionel Messi", "correct": false },
                { "text": "Cristiano Ronaldo", "correct": true },
                { "text": "Pele", "correct": false },
                { "text": "Neymar", "correct": false }
            ]
        },
        {
            "question": "Which sport is associated with the Ryder Cup?",
            "answers": [
                { "text": "Tennis", "correct": false },
                { "text": "Golf", "correct": true },
                { "text": "Basketball", "correct": false },
                { "text": "Cricket", "correct": false }
            ]
        },
        {
            "question": "Which country hosted the 2022 FIFA World Cup?",
            "answers": [
                { "text": "Russia", "correct": false },
                { "text": "Qatar", "correct": true },
                { "text": "France", "correct": false },
                { "text": "Japan", "correct": false }
            ]
        },
        {
            "question": "Which Indian cricketer is known as 'The Wall'?",
            "answers": [
                { "text": "Rahul Dravid", "correct": true },
                { "text": "Sourav Ganguly", "correct": false },
                { "text": "VVS Laxman", "correct": false },
                { "text": "Virat Kohli", "correct": false }
            ]
        },
        {
            "question": "Which Indian cricketer is known as 'Captain Cool'?",
            "answers": [
                { "text": "MS Dhoni", "correct": true },
                { "text": "Virat Kohli", "correct": false },
                { "text": "Sourav Ganguly", "correct": false },
                { "text": "Kapil Dev", "correct": false }
            ]
        },
        {
            "question": "Which country has won the most FIFA World Cup titles?",
            "answers": [
                { "text": "Brazil", "correct": true },
                { "text": "Germany", "correct": false },
                { "text": "Argentina", "correct": false },
                { "text": "France", "correct": false }
            ]
        },
        {
            "question": "Who won the Golden Boot in the 2018 FIFA World Cup?",
            "answers": [
                { "text": "Lionel Messi", "correct": false },
                { "text": "Harry Kane", "correct": true },
                { "text": "Neymar", "correct": false },
                { "text": "Luka Modric", "correct": false }
            ]
        },
        {
            "question": "Which country won the most medals at the 2021 Tokyo Olympics?",
            "answers": [
                { "text": "China", "correct": false },
                { "text": "Russia", "correct": false },
                { "text": "United States", "correct": true },
                { "text": "Great Britain", "correct": false }
            ]
        },
        {
            "question": "Which Indian athlete became the first to qualify for the finals of the long jump at the World Championships?",
            "answers": [
                { "text": "Anju Bobby George", "correct": true },
                { "text": "Neeraj Chopra", "correct": false },
                { "text": "P.T. Usha", "correct": false },
                { "text": "Milkha Singh", "correct": false }
            ]
        },
        {
            "question": "Which Indian badminton player won the All England Open in 1980?",
            "answers": [
                { "text": "Pullela Gopichand", "correct": false },
                { "text": "Prakash Padukone", "correct": true },
                { "text": "Saina Nehwal", "correct": false },
                { "text": "Kidambi Srikanth", "correct": false }
            ]
        },
        {
            "question": "Which Grand Slam tennis tournament is played on clay courts?",
            "answers": [
                { "text": "Wimbledon", "correct": false },
                { "text": "French Open", "correct": true },
                { "text": "Australian Open", "correct": false },
                { "text": "US Open", "correct": false }
            ]
        }
    ]
};