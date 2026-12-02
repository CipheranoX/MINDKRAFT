const allRiddles = [
    { riddle: "I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?", answer: "echo", hint: "It's a sound that repeats." },
    { riddle: "What has keys but can’t open locks?", answer: "piano", hint: "It's a musical instrument." },
    { riddle: "What has to be broken before you can use it?", answer: "egg", hint: "You eat it for breakfast sometimes." },
    { riddle: "I’m tall when I’m young, and I’m short when I’m old. What am I?", answer: "candle", hint: "It provides light." },
    { riddle: "What gets wetter as it dries something?", answer: "towel", hint: "It helps you dry off after a shower." },
    { riddle: "What has hands but can’t clap?", answer: "clock", hint: "It tells time." },
    { riddle: "What has a thumb and four fingers but is not alive?", answer: "glove", hint: "You wear it on your hand." },
    { riddle: "What has many teeth but can’t bite?", answer: "comb", hint: "You use it to style your hair." },
    { riddle: "What is full of holes but still holds water?", answer: "sponge", hint: "It's used for cleaning." },
    { riddle: "What has a neck but no head?", answer: "bottle", hint: "It holds liquids." },
    { riddle: "The more of this there is, the less you see. What is it?", answer: "darkness", hint: "It's what night brings." },
    { riddle: "I follow you all the time and copy your every move, but you can't touch me or catch me. What am I?", answer: "shadow", altAnswers: ["your shadow"], hint: "It's always behind you." },
    { riddle: "Where does today come before yesterday?", answer: "dictionary", hint: "Here words are arranged in alphabetical order." },
    { riddle: "If you've got me, you want to share me; if you share me, you haven't kept me. What am I?", answer: "secret", altAnswers: ["a secret"], hint: "It loses its meaning when it's spoken." },

    { riddle: "What kind of band never plays music?", answer: "rubber band", hint: "Used for binding items." },
    { riddle: "You see me once in June, twice in November and not at all in May. What am I?", answer: "e", altAnswers: ["the letter e", "letter e"], hint: "Look carefully at the months mentioned." },
    { riddle: "What is 3/7 chicken, 2/3 cat and 2/4 goat?", answer: "chicago", hint: "Combine parts of the animal's name to find the city name." },
    { riddle: "What is the end of everything?", answer: "g", altAnswers: ["the letter g", "letter g"], hint: "It's a letter." },
    { riddle: "If you drop me I'm sure to crack, but give me a smile and I'll always smile back. What am I?", answer: "mirror", hint: "It always returns your expression." },
    { riddle: "Forward, I am heavy; backward, I am not. What am I?", answer: "ton", hint: "Reversed gives 'not'." },
    { riddle: "What two things can you never have for breakfast?", answer: "lunch and dinner", hint: "Meals that are typically not part of the morning." },
    { riddle: "What do you call a bear with no teeth?", answer: "gummy bear", hint: "A type of candy." },
    { riddle: "What kind of tree can you carry in your palm?", answer: "palm tree", hint: "A part of your hand." },
    { riddle: "There is one word spelled wrong in every English dictionary. What is it?", answer: "wrong", hint: "It's a word that describes itself." },
    { riddle: "What comes down but never goes up?", answer: "rain", hint: "It falls from the sky." },
    { riddle: "What can you catch but not throw?", answer: "cold", altAnswers: ["a cold"], hint: "It's a common illness." },
    { riddle: "What has one eye but can’t see?", answer: "needle", hint: "It's used for sewing." },
    { riddle: "What gets bigger the more you take away?", answer: "hole", altAnswers: ["a hole"], hint: "It’s an empty space." },
    { riddle: "What has cities but no houses, forests but no trees, and rivers but no water?", answer: "map", altAnswers: ["a map"], hint: "It shows locations and places." },

    { riddle: "What is so fragile that saying its name breaks it?", answer: "silence", hint: "It's the absence of sound." },
    { riddle: "What is at the end of a rainbow?", answer: "w", altAnswers: ["the letter w", "letter w"], hint: "It’s a letter." },
    { riddle: "What can be cracked, made, told, and played?", answer: "joke", altAnswers: ["a joke"], hint: "It makes people laugh." },
    { riddle: "What starts with T, ends with T, and has T in it?", answer: "teapot", hint: "It’s used to make tea." },
    { riddle: "What is seen in the middle of March and April but can't be seen at the beginning of either month?", answer: "r", altAnswers: ["the letter r", "letter r"], hint: "It's a letter." },
    { riddle: "What makes 'you', young?", answer: "n and g", altAnswers: ["ng"], hint: "Look at the letters in the word 'young'—they hold a clue to the answer." },
    { riddle: "I am a seven letter word. I am very heavy. Take away two letters from me and you will get 8. Take away one letter and you will get 80. Who am I?", answer: "weighty", hint: "A synonym for heavy." },
    { riddle: "What has a bark but doesn’t bite?", answer: "tree", altAnswers: ["a tree"], hint: "It grows in the forest." },
    { riddle: "What is light as a feather, yet the strongest man can’t hold it for much longer than a minute?", answer: "breath", altAnswers: ["your breath"], hint: "It’s essential for life." },
    { riddle: "What runs but never walks, has a bed but never sleeps, and has a mouth but never eats?", answer: "river", altAnswers: ["a river"], hint: "It flows through landscapes." },
    { riddle: "What is always coming but never arrives?", answer: "tomorrow", hint: "It’s the next day." },
    { riddle: "What is greater than God, more evil than the devil, the poor have it, the rich need it, and if you eat it, you’ll die?", answer: "nothing", hint: "It's not a physical thing; it implies a complete absence of anything." },
    { riddle: "What gets sharper the more you use it?", answer: "brain", altAnswers: ["your brain"], hint: "It helps you think." },
    { riddle: "What has four legs but can’t walk?", answer: "table", altAnswers: ["a table"], hint: "You place things on it." }
];

let riddles = [];
let currentRiddleIndex = 0;
let showHint = false;
let selectedSessionLength = 13;
let outcomes = []; // Tracks "solved", "missed", or "skipped" per index

function shuffleArray(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function prepareRiddleQueue(count) {
    const seenIndices = JSON.parse(localStorage.getItem("mindkraft_seen_riddles")) || [];
    const unseen = [];
    const seen = [];

    allRiddles.forEach((item, index) => {
        const entry = { ...item, originalIndex: index };
        if (seenIndices.includes(index)) {
            seen.push(entry);
        } else {
            unseen.push(entry);
        }
    });

    if (unseen.length === 0) {
        localStorage.removeItem("mindkraft_seen_riddles");
        riddles = shuffleArray(seen).slice(0, count);
    } else {
        const combined = [...shuffleArray(unseen), ...shuffleArray(seen)];
        riddles = combined.slice(0, count);
    }
}

function markRiddleAsSeen(originalIndex) {
    let seenIndices = JSON.parse(localStorage.getItem("mindkraft_seen_riddles")) || [];
    if (!seenIndices.includes(originalIndex)) {
        seenIndices.push(originalIndex);
        localStorage.setItem("mindkraft_seen_riddles", JSON.stringify(seenIndices));
    }
}

function setSessionLength(count, btnElement) {
    selectedSessionLength = count;
    document.querySelectorAll(".length-pill").forEach(pill => pill.classList.remove("active"));
    btnElement.classList.add("active");
    document.getElementById("startButton").innerText = `Begin Session (${count}) →`;
}

window.onload = function () {
    document.getElementById("start-screen").style.display = "block";
    document.getElementById("riddle-container").style.display = "none";
    document.getElementById("summary-screen").style.display = "none";

    document.getElementById("answer").addEventListener("keypress", function (e) {
        if (e.key === "Enter" && document.getElementById("inputGroup").style.display !== "none") {
            checkAnswer();
        }
    });
};

function startGame() {
    prepareRiddleQueue(selectedSessionLength);
    currentRiddleIndex = 0;
    outcomes = new Array(riddles.length).fill("skipped");

    document.getElementById("start-screen").style.display = "none";
    document.getElementById("summary-screen").style.display = "none";
    document.getElementById("riddle-container").style.display = "block";
    showRiddle();
}

function showRiddle() {
    const current = riddles[currentRiddleIndex];
    markRiddleAsSeen(current.originalIndex);

    const num = String(currentRiddleIndex + 1).padStart(2, "0");
    const total = String(riddles.length).padStart(2, "0");
    document.getElementById("progress-counter").innerText = `${num} / ${total}`;

    document.getElementById("riddle").innerText = current.riddle;
    document.getElementById("hint").style.display = "none";
    const feedbackEl = document.getElementById("feedback");
    feedbackEl.innerText = "";
    feedbackEl.className = "";

    document.getElementById("answer").value = "";
    document.getElementById("inputGroup").style.display = "flex";

    const secondaryActions = document.getElementById("secondaryActions");
    const prevBtn = document.getElementById("prevButton");
    secondaryActions.style.display = "grid";

    if (currentRiddleIndex === 0) {
        prevBtn.style.display = "none";
        secondaryActions.style.gridTemplateColumns = "1fr 1fr";
    } else {
        prevBtn.style.display = "block";
        secondaryActions.style.gridTemplateColumns = "1fr 1fr 1fr";
    }

    document.getElementById("nextButton").style.display = "none";
    document.getElementById("nextButton").innerText =
        currentRiddleIndex === riddles.length - 1 ? "Finish Session →" : "Next Riddle →";
    document.getElementById("answer").focus();
    showHint = false;
}

function showHintFunction() {
    if (!showHint) {
        const hintText = riddles[currentRiddleIndex].hint;
        document.getElementById("hint").innerText = "Hint: " + hintText;
        document.getElementById("hint").style.display = "block";
        showHint = true;
    }
}

function checkAnswer() {
    const userAnswer = document.getElementById("answer").value.trim().toLowerCase();
    if (!userAnswer) return;

    const current = riddles[currentRiddleIndex];
    const validAnswers = [
        current.answer.toLowerCase(),
        ...(current.altAnswers ? current.altAnswers.map(a => a.toLowerCase()) : [])
    ];

    const feedbackEl = document.getElementById("feedback");
    if (validAnswers.includes(userAnswer)) {
        outcomes[currentRiddleIndex] = "solved";
        feedbackEl.innerText = "✓ Correct! Well done.";
        feedbackEl.className = "correct-msg";
    } else {
        outcomes[currentRiddleIndex] = "missed";
        feedbackEl.innerText = "✕ Incorrect — Answer: " + current.answer;
        feedbackEl.className = "wrong-msg";
    }

    document.getElementById("inputGroup").style.display = "none";
    document.getElementById("secondaryActions").style.display = "none";
    document.getElementById("nextButton").style.display = "block";
}

function advanceOrFinish() {
    if (currentRiddleIndex + 1 < riddles.length) {
        currentRiddleIndex++;
        showRiddle();
    } else {
        showSummary();
    }
}

function skipRiddle() {
    outcomes[currentRiddleIndex] = "skipped";
    advanceOrFinish();
}

function playAgain() {
    advanceOrFinish();
}

function goToPreviousRiddle() {
    if (currentRiddleIndex > 0) {
        currentRiddleIndex--;
        showRiddle();
    }
}

function showSummary() {
    document.getElementById("riddle-container").style.display = "none";
    document.getElementById("summary-screen").style.display = "block";
    document.getElementById("progress-counter").innerText = "SESSION REPORT";

    const solvedCount = outcomes.filter(o => o === "solved").length;
    const missedCount = outcomes.filter(o => o === "missed").length;
    const skippedCount = outcomes.filter(o => o === "skipped").length;
    const total = riddles.length;
    const accuracy = Math.round((solvedCount / total) * 100);

    document.getElementById("statSolved").innerText = solvedCount;
    document.getElementById("statMissed").innerText = missedCount;
    document.getElementById("statSkipped").innerText = skippedCount;

    // Color-code ring and rank badge based on performance
    const ringFill = document.getElementById("ringFill");
    const rankBadge = document.getElementById("rankBadge");
    let accentColor = "#34d399";
    let rankText = "RIDDLE MASTER";

    if (accuracy >= 80) {
        accentColor = "#34d399";
        rankText = "RIDDLE MASTER";
    } else if (accuracy >= 50) {
        accentColor = "#38bdf8";
        rankText = "SHARP THINKER";
    } else {
        accentColor = "#fbbf24";
        rankText = "WARMING UP";
    }

    ringFill.style.stroke = accentColor;
    rankBadge.innerText = rankText;
    rankBadge.style.color = accentColor;
    rankBadge.style.borderColor = `${accentColor}40`;
    rankBadge.style.background = `${accentColor}1A`;

    // Animate circular ring stroke (circumference = 2 * PI * 62 = 389.56)
    const circumference = 389.56;
    ringFill.style.strokeDashoffset = circumference;
    requestAnimationFrame(() => {
        const targetOffset = circumference - (accuracy / 100) * circumference;
        ringFill.style.strokeDashoffset = targetOffset;
    });

    // Smoothly count up percentage number
    let currentPercent = 0;
    const percentEl = document.getElementById("accuracyPercent");
    const step = Math.max(1, Math.ceil(accuracy / 25));
    const timer = setInterval(() => {
        currentPercent += step;
        if (currentPercent >= accuracy) {
            currentPercent = accuracy;
            clearInterval(timer);
        }
        percentEl.innerText = `${currentPercent}%`;
    }, 25);
}

function resetToMenu() {
    document.getElementById("summary-screen").style.display = "none";
    document.getElementById("start-screen").style.display = "block";
    document.getElementById("progress-counter").innerText = "SELECT LENGTH";
}