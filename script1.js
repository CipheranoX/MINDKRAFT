window.onload = function () {
  const allWords = [
    // From script1(1).js
    { word: "MOUSE", hint: "Touchpad ain't got nothing on me" },
    { word: "JAVASCRIPT", hint: "Love it or hate it, frontend devs need it" },
    { word: "ENTERTAINMENT", hint: "This hangman game is..." },
    { word: "UNDEFINED", hint: "I'm declared, but don't have a value" },
    { word: "SPAGHET", hint: "Somebody toucha my..." },
    { word: "WAY", hint: "You do not know the..." },
    { word: "GUITAR", hint: "A musical instrument with strings." },
    { word: "OXYGEN", hint: "A colorless, odorless gas essential for life." },
    { word: "MOUNTAIN", hint: "Usually has a peak and may be covered with snow." },
    { word: "PAINTING", hint: "An art form using colors on a surface to create images or expression." },
    { word: "ASTRONOMY", hint: "The scientific study of celestial objects and phenomena." },
    { word: "FOOTBALL", hint: "A popular sport played with a spherical ball." },
    { word: "CHOCOLATE", hint: "A sweet treat made from cocoa beans." },
    { word: "BUTTERFLY", hint: "An insect with colorful wings and a slender body." },
    { word: "HISTORY", hint: "The study of past events and human civilization." },
    { word: "PIZZA", hint: "A savory dish consisting of a round, flattened base with toppings." },
    { word: "CAMERA", hint: "A device used to capture and record images or videos." },
    { word: "DIAMOND", hint: "Hardest gem in the world." },
    { word: "ADVENTURE", hint: "An exciting or daring experience." },
    { word: "SCIENCE", hint: "The systematic study of the structure and behavior of the physical and natural world." },
    { word: "BICYCLE", hint: "A human-powered vehicle with two wheels." },
    { word: "SUNSET", hint: "The daily disappearance of the sun below the horizon." },

    // From script1(2).js
    { word: "COFFEE", hint: "A popular caffeinated beverage made from roasted coffee beans." },
    { word: "DANCE", hint: "A rhythmic movement of the body often performed to music." },
    { word: "GALAXY", hint: "A vast system of stars, gas, and dust held together by gravity." },
    { word: "ORCHESTRA", hint: "A large ensemble of musicians playing various instruments." },
    { word: "VOLCANO", hint: "A mountain or hill with a vent through which lava, rock fragments, hot vapor, and gas are ejected." },
    { word: "NOVEL", hint: "A long work of fiction, typically with a complex plot and characters." },
    { word: "SCULPTURE", hint: "A three-dimensional art form created by shaping or combining materials." },
    { word: "SYMPHONY", hint: "A long musical composition for a full orchestra, typically in multiple movements." },
    { word: "ARCHITECTURE", hint: "The art and science of designing and constructing buildings." },
    { word: "ASTRONAUT", hint: "A person trained to travel and work in space." },
    { word: "WATERFALL", hint: "A cascade of water falling from a height, often in a picturesque setting." },
    { word: "TECHNOLOGY", hint: "The application of scientific knowledge for practical purposes." },
    { word: "RAINBOW", hint: "A natural phenomenon in which sunlight is scattered by atmospheric particles, creating a spectrum of colors." },
    { word: "UNIVERSE", hint: "All existing matter and space considered as a whole." },
    { word: "PIANO", hint: "A large keyboard musical instrument with strings struck by hammers when keys are pressed." },
    { word: "VACATION", hint: "A period of rest and leisure, typically spent traveling or relaxing." },
    { word: "RAINFOREST", hint: "A dense tropical forest with a high amount of rainfall." },
    { word: "THEATER", hint: "A place where people go to watch live performances." },
    { word: "TELEPHONE", hint: "A device used to transmit and receive voice communications." },
    { word: "LANGUAGE", hint: "A system of communication used by a particular country or community." },
    { word: "DESERT", hint: "A barren area of land where little precipitation occurs." },
    { word: "SUNFLOWER", hint: "A tall, yellow flowering plant that faces the sun." },

    // From script1(3).js
    { word: "FANTASY", hint: "A genre of literature or art that involves imaginative or unreal events or characters." },
    { word: "TELESCOPE", hint: "An instrument used to observe distant objects in the sky." },
    { word: "BREEZE", hint: "A gentle, soft wind." },
    { word: "OASIS", hint: "A fertile spot in a desert where water is found." },
    { word: "PHOTOGRAPHY", hint: "The art of capturing moments through images." },
    { word: "SAFARI", hint: "A journey or expedition to observe wild animals in their natural habitat." },
    { word: "PLANET", hint: "A celestial body that orbits a star." },
    { word: "RIVER", hint: "A large natural stream of water flowing in a channel to the sea, a lake, or another river." },
    { word: "TROPICAL", hint: "Related to the regions near the equator, characterized by hot and humid weather." },
    { word: "MYSTERIOUS", hint: "Involving or full of mystery; hard to understand." },
    { word: "WHISPER", hint: "A soft, low sound made by someone speaking quietly or at a distance." },
    { word: "SHADOW", hint: "A dark area or shape produced by a body coming between rays of light and a surface." },
    { word: "SECRET", hint: "Something that is kept hidden or unknown from others." },
    { word: "CURIOSITY", hint: "A strong desire to know or learn something." },
    { word: "UNPREDICTABLE", hint: "Not able to be foreseen or known beforehand; uncertain." },
    { word: "ILLUSION", hint: "A false perception or belief; a deceptive appearance or impression." },
    { word: "MOONLIGHT", hint: "The light from the moon." },
    { word: "VIBRANT", hint: "Full of energy, brightness, and life." },
    { word: "NOSTALGIA", hint: "A sentimental longing or wistful affection for the past." },
    { word: "BRILLIANT", hint: "Exceptionally clever, talented, or impressive." }
  ];

  // Picks a random word the user hasn't played yet on Vercel
  function getNextWord() {
    let seenIndices = JSON.parse(localStorage.getItem("mindkraft_seen_hangman")) || [];
    let available = allWords
      .map((item, index) => ({ ...item, index }))
      .filter(item => !seenIndices.includes(item.index));

    // Reset memory once all 64 words have been played
    if (available.length === 0) {
      seenIndices = [];
      available = allWords.map((item, index) => ({ ...item, index }));
    }

    const chosen = available[Math.floor(Math.random() * available.length)];
    seenIndices.push(chosen.index);
    localStorage.setItem("mindkraft_seen_hangman", JSON.stringify(seenIndices));
    return chosen;
  }

  let newGame = document.getElementById("newGame");
  newGame.onclick = startNewGame;

  class Hangman {
    constructor() {
      const selected = getNextWord();
      this.wordString = selected.word;
      this.wordToGuess = selected.word.split("");
      this.category = selected.hint;
      this.placeholderArray = Array(this.wordToGuess.length).fill("_");
      this.guessed = [];
      this.lives = 6;
    }

    setupNewWord() {
      let guessWrapper = document.getElementById("guessWrapper");
      let placeholderP = document.createElement("p");
      let category = document.getElementById("categoryName");
      category.innerHTML = this.category;

      placeholderP.setAttribute("id", "placeholderP");
      placeholderP.innerHTML = this.placeholderArray.join(" ");
      guessWrapper.appendChild(placeholderP);

      let userLetter = document.getElementById("userLetter");
      userLetter.onkeypress = this.handleKeyPress.bind(this);
      userLetter.focus();

      let guessButton = document.getElementById("guessButton");
      guessButton.onclick = this.handleClick.bind(this);
    }

    handleClick() {
      let userLetterInput = document.getElementById("userLetter");
      let userLetter = userLetterInput.value.toUpperCase();
      let warningText = document.getElementById("warningText");
      let wrongLetters = document.querySelector("#wrongLetters span");

      if (!/[a-zA-Z]/.test(userLetter)) {
        unhideElements("hidden", warningText);
        warningText.innerHTML = "Please enter a letter from A-Z";
      } else {
        hideElements("hidden", warningText);

        if (
          this.wordToGuess.indexOf(userLetter) > -1 &&
          this.guessed.indexOf(userLetter) === -1
        ) {
          this.checkGuess(userLetter);
          hideElements("hidden", warningText);
        } else if (
          this.wordToGuess.indexOf(userLetter) === -1 &&
          this.guessed.indexOf(userLetter) === -1
        ) {
          hideElements("hidden", warningText);
          unhideElements("hidden", wrongLetters.parentNode);
          wrongLetters.innerHTML += userLetter + " ";
          this.lives--;
          hangerDraw(this.lives);
          hideLives(this.lives);
        } else {
          unhideElements("hidden", warningText);
          warningText.innerHTML = "Already typed " + userLetter;
        }

        if (this.guessed.indexOf(userLetter) === -1) {
          this.guessed.push(userLetter);
        }

        if (this.placeholderArray.indexOf("_") === -1) {
          gameOver(true, this.wordString);
        } else if (this.lives === 0) {
          gameOver(false, this.wordString);
        }
      }
      userLetterInput.value = "";
      userLetterInput.focus();
    }

    checkGuess(userLetter) {
      let placeholderP = document.getElementById("placeholderP");
      this.placeholderArray = this.placeholderArray.map((el, i) =>
        this.wordToGuess[i] === userLetter ? userLetter : el
      );
      placeholderP.innerHTML = this.placeholderArray.join(" ");
    }

    handleKeyPress(e) {
      if (e.key === "Enter" || e.keyCode === 13) {
        document.getElementById("guessButton").click();
      }
    }
  }

  function gameOver(win, word) {
    let winMessage = document.getElementById("statusMessage");
    let btnWrapper = document.querySelector(".button-wrapper");
    hideElements("hidden", btnWrapper);
    if (win) {
      winMessage.innerHTML = "You Win!";
      winMessage.style.color = "green";
    } else {
      winMessage.innerHTML = "Game Over! Word was: " + word;
      winMessage.style.color = "rgb(239, 83, 80)";
    }
  }

  function hangerDraw(num) {
    let show = document.getElementById(`show${num}`);
    unhideElements("hidden", show);
  }

  function hideLives(num) {
    let life = document.getElementById(`life${num}`);
    hideElements("hiddenLife", life);
  }

  function hideElements(myclass, ...els) {
    for (let el of els) {
      el.classList.add(myclass);
    }
  }

  function unhideElements(myclass, ...els) {
    for (let el of els) {
      el.classList.remove(myclass);
    }
  }

  function startNewGame() {
    let btnWrapper = document.querySelector(".button-wrapper");
    let winMessage = document.getElementById("statusMessage");
    let wrongLetters = document.querySelector("#wrongLetters span");
    let warningText = document.querySelector("#warningText");
    let hiddenHangman = Array.from(document.querySelectorAll("svg .bodyPart"));
    let hiddenLives = Array.from(document.querySelectorAll(".lives"));

    for (let bodyPart of hiddenHangman) {
      hideElements("hidden", bodyPart);
    }

    for (let life of hiddenLives) {
      unhideElements("hiddenLife", life);
    }

    wrongLetters.innerHTML = "";
    unhideElements("hidden", btnWrapper);
    hideElements("hidden", wrongLetters.parentNode, warningText);
    winMessage.innerHTML = "Hangman Game";
    winMessage.style.color = "black";
    let oldP = document.getElementById("placeholderP");
    if (oldP && oldP.parentNode) {
      oldP.parentNode.removeChild(oldP);
    }

    let currentGame = new Hangman();
    currentGame.setupNewWord();
  }

  let currentGame = new Hangman();
  currentGame.setupNewWord();
};