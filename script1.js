window.onload = function () {
  const allWords = [
    { word: "MOUSE", topic: "Computer Desk Gear", hint: "Touchpad ain't got nothing on me" },
    { word: "JAVASCRIPT", topic: "Web Scripting Language", hint: "Love it or hate it, frontend devs need it" },
    { word: "ENTERTAINMENT", topic: "Fun & Leisure", hint: "This hangman game is..." },
    { word: "UNDEFINED", topic: "JS Variable State", hint: "I'm declared, but don't have a value" },
    { word: "SPAGHET", topic: "Classic 2018 Meme", hint: "Somebody toucha my..." },
    { word: "WAY", topic: "Classic 2018 Meme", hint: "You do not know the..." },
    { word: "GUITAR", topic: "Six-String Instrument", hint: "A musical instrument with strings." },
    { word: "OXYGEN", topic: "Essential Element", hint: "A colorless, odorless gas essential for life." },
    { word: "MOUNTAIN", topic: "High-Altitude Landform", hint: "Usually has a peak and may be covered with snow." },
    { word: "PAINTING", topic: "Canvas & Brush Art", hint: "An art form using colors on a surface to create images or expression." },
    { word: "ASTRONOMY", topic: "Study of the Cosmos", hint: "The scientific study of celestial objects and phenomena." },
    { word: "FOOTBALL", topic: "Global Pitch Sport", hint: "A popular sport played with a spherical ball." },
    { word: "CHOCOLATE", topic: "Sweet Cocoa Treat", hint: "A sweet treat made from cocoa beans." },
    { word: "BUTTERFLY", topic: "Winged Garden Insect", hint: "An insect with colorful wings and a slender body." },
    { word: "HISTORY", topic: "Study of the Past", hint: "The study of past events and human civilization." },
    { word: "PIZZA", topic: "Italian Comfort Food", hint: "A savory dish consisting of a round, flattened base with toppings." },
    { word: "CAMERA", topic: "Photography Gear", hint: "A device used to capture and record images or videos." },
    { word: "DIAMOND", topic: "Precious Gemstone", hint: "Hardest gem in the world." },
    { word: "ADVENTURE", topic: "Thrilling Journey", hint: "An exciting or daring experience." },
    { word: "SCIENCE", topic: "Study of Nature & Laws", hint: "The systematic study of the structure and behavior of the physical and natural world." },
    { word: "BICYCLE", topic: "Two-Wheel Ride", hint: "A human-powered vehicle with two wheels." },
    { word: "SUNSET", topic: "Evening Sky Scene", hint: "The daily disappearance of the sun below the horizon." },

    { word: "COFFEE", topic: "Morning Caffeine", hint: "A popular caffeinated beverage made from roasted coffee beans." },
    { word: "DANCE", topic: "Rhythmic Movement", hint: "A rhythmic movement of the body often performed to music." },
    { word: "GALAXY", topic: "Massive Star System", hint: "A vast system of stars, gas, and dust held together by gravity." },
    { word: "ORCHESTRA", topic: "Large Music Ensemble", hint: "A large ensemble of musicians playing various instruments." },
    { word: "VOLCANO", topic: "Lava-Erupting Peak", hint: "A mountain or hill with a vent through which lava, rock fragments, hot vapor, and gas are ejected." },
    { word: "NOVEL", topic: "Long Fiction Book", hint: "A long work of fiction, typically with a complex plot and characters." },
    { word: "SCULPTURE", topic: "3D Carved or Molded Art", hint: "A three-dimensional art form created by shaping or combining materials." },
    { word: "SYMPHONY", topic: "Multi-Movement Composition", hint: "A long musical composition for a full orchestra, typically in multiple movements." },
    { word: "ARCHITECTURE", topic: "Building Design", hint: "The art and science of designing and constructing buildings." },
    { word: "ASTRONAUT", topic: "Space Traveler", hint: "A person trained to travel and work in space." },
    { word: "WATERFALL", topic: "Cascading River Drop", hint: "A cascade of water falling from a height, often in a picturesque setting." },
    { word: "TECHNOLOGY", topic: "Applied Engineering", hint: "The application of scientific knowledge for practical purposes." },
    { word: "RAINBOW", topic: "Post-Rain Sky Arc", hint: "A natural phenomenon in which sunlight is scattered by atmospheric particles, creating a spectrum of colors." },
    { word: "UNIVERSE", topic: "All Space & Matter", hint: "All existing matter and space considered as a whole." },
    { word: "PIANO", topic: "88-Key Instrument", hint: "A large keyboard musical instrument with strings struck by hammers when keys are pressed." },
    { word: "VACATION", topic: "Holiday Getaway", hint: "A period of rest and leisure, typically spent traveling or relaxing." },
    { word: "RAINFOREST", topic: "Dense Jungle Biome", hint: "A dense tropical forest with a high amount of rainfall." },
    { word: "THEATER", topic: "Live Stage Venue", hint: "A place where people go to watch live performances." },
    { word: "TELEPHONE", topic: "Voice Call Device", hint: "A device used to transmit and receive voice communications." },
    { word: "LANGUAGE", topic: "Spoken or Written System", hint: "A system of communication used by a particular country or community." },
    { word: "DESERT", topic: "Arid Sand Landscape", hint: "A barren area of land where little precipitation occurs." },
    { word: "SUNFLOWER", topic: "Tall Yellow Bloom", hint: "A tall, yellow flowering plant that faces the sun." },

    { word: "FANTASY", topic: "Magic & Myth Genre", hint: "A genre of literature or art that involves imaginative or unreal events or characters." },
    { word: "TELESCOPE", topic: "Stargazing Gear", hint: "An instrument used to observe distant objects in the sky." },
    { word: "BREEZE", topic: "Gentle Wind", hint: "A gentle, soft wind." },
    { word: "OASIS", topic: "Desert Water Spot", hint: "A fertile spot in a desert where water is found." },
    { word: "PHOTOGRAPHY", topic: "Lens & Light Art", hint: "The art of capturing moments through images." },
    { word: "SAFARI", topic: "Wildlife Expedition", hint: "A journey or expedition to observe wild animals in their natural habitat." },
    { word: "PLANET", topic: "Orbiting World", hint: "A celestial body that orbits a star." },
    { word: "RIVER", topic: "Flowing Freshwater", hint: "A large natural stream of water flowing in a channel to the sea, a lake, or another river." },
    { word: "TROPICAL", topic: "Warm Equator Climate", hint: "Related to the regions near the equator, characterized by hot and humid weather." },
    { word: "MYSTERIOUS", topic: "Hard-to-Explain Vibe", hint: "Involving or full of mystery; hard to understand." },
    { word: "WHISPER", topic: "Quiet Spoken Voice", hint: "A soft, low sound made by someone speaking quietly or at a distance." },
    { word: "SHADOW", topic: "Blocked Light Silhouette", hint: "A dark area or shape produced by a body coming between rays of light and a surface." },
    { word: "SECRET", topic: "Hidden Information", hint: "Something that is kept hidden or unknown from others." },
    { word: "CURIOSITY", topic: "Eager-to-Learn Trait", hint: "A strong desire to know or learn something." },
    { word: "UNPREDICTABLE", topic: "Hard-to-Foresee Trait", hint: "Not able to be foreseen or known beforehand; uncertain." },
    { word: "ILLUSION", topic: "Visual or Mental Trick", hint: "A false perception or belief; a deceptive appearance or impression." },
    { word: "MOONLIGHT", topic: "Nighttime Glow", hint: "The light from the moon." },
    { word: "VIBRANT", topic: "Bold & Lively Energy", hint: "Full of energy, brightness, and life." },
    { word: "NOSTALGIA", topic: "Wistful Past Memory", hint: "A sentimental longing or wistful affection for the past." },
    { word: "BRILLIANT", topic: "Exceptionally Clever", hint: "Exceptionally clever, talented, or impressive." }
  ];

  const KEYBOARD_ROWS = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["Z", "X", "C", "V", "B", "N", "M"]
  ];

  let streak = parseInt(localStorage.getItem("mindkraft_hangman_streak") || "0", 10);
  let activeGame = null;

  function updateStreakUI() {
    document.getElementById("streakCounter").innerText = `STREAK: ${streak}`;
  }

  function getNextWord() {
    let seenIndices = JSON.parse(localStorage.getItem("mindkraft_seen_hangman")) || [];
    let available = allWords
      .map((item, index) => ({ ...item, index }))
      .filter(item => !seenIndices.includes(item.index));

    if (available.length === 0) {
      seenIndices = [];
      available = allWords.map((item, index) => ({ ...item, index }));
    }

    const chosen = available[Math.floor(Math.random() * available.length)];
    seenIndices.push(chosen.index);
    localStorage.setItem("mindkraft_seen_hangman", JSON.stringify(seenIndices));
    return chosen;
  }

  class Hangman {
    constructor() {
      const selected = getNextWord();
      this.wordString = selected.word;
      this.wordToGuess = selected.word.split("");
      this.topic = selected.topic;
      this.hint = selected.hint;
      this.guessed = [];
      this.lives = 6;
      this.isOver = false;
    }

    init() {
      document.getElementById("topicName").innerText = this.topic;

      const hintText = document.getElementById("categoryName");
      const hintBtn = document.getElementById("hintButton");

      hintText.innerText = "Hint: " + this.hint;
      hintText.classList.add("hidden");
      hintBtn.classList.remove("hidden");

      hintBtn.onclick = () => {
        hintBtn.classList.add("hidden");
        hintText.classList.remove("hidden");
      };

      this.renderTiles();
      this.renderKeyboard();
    }

    renderTiles() {
      const wrapper = document.getElementById("guessWrapper");
      wrapper.innerHTML = "";
      this.wordToGuess.forEach((char, idx) => {
        const tile = document.createElement("div");
        tile.className = "letter-tile";
        tile.id = `tile-${idx}`;
        tile.innerText = "";
        wrapper.appendChild(tile);
      });
    }

    renderKeyboard() {
      const kb = document.getElementById("keyboard");
      kb.innerHTML = "";
      KEYBOARD_ROWS.forEach(row => {
        const rowDiv = document.createElement("div");
        rowDiv.className = "kb-row";
        row.forEach(letter => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "key-btn";
          btn.id = `key-${letter}`;
          btn.innerText = letter;
          btn.onclick = () => this.guessLetter(letter);
          rowDiv.appendChild(btn);
        });
        kb.appendChild(rowDiv);
      });
    }

    guessLetter(letter) {
      if (this.isOver || this.guessed.includes(letter)) return;
      this.guessed.push(letter);

      const keyBtn = document.getElementById(`key-${letter}`);
      if (keyBtn) keyBtn.disabled = true;

      if (this.wordToGuess.includes(letter)) {
        if (keyBtn) keyBtn.classList.add("used-correct");
        this.wordToGuess.forEach((char, idx) => {
          if (char === letter) {
            const tile = document.getElementById(`tile-${idx}`);
            tile.innerText = letter;
            tile.classList.add("revealed");
          }
        });

        const allSolved = this.wordToGuess.every(c => this.guessed.includes(c));
        if (allSolved) {
          this.finishRound(true);
        }
      } else {
        if (keyBtn) keyBtn.classList.add("used-wrong");
        this.lives--;
        const bodyPart = document.getElementById(`show${this.lives}`);
        if (bodyPart) bodyPart.classList.remove("hidden");

        const pip = document.getElementById(`life${this.lives}`);
        if (pip) {
          pip.classList.remove("active");
          pip.classList.add("lost");
        }

        if (this.lives === 0) {
          this.finishRound(false);
        }
      }
    }

    finishRound(won) {
      this.isOver = true;
      document.querySelectorAll(".key-btn").forEach(btn => (btn.disabled = true));

      const banner = document.getElementById("roundBanner");
      banner.classList.remove("hidden", "win", "lose");

      if (won) {
        streak++;
        banner.classList.add("win");
        banner.innerText = `✓ Nailed it! "${this.wordString}" solved with ${this.lives} ${this.lives === 1 ? "life" : "lives"} left.`;
      } else {
        streak = 0;
        banner.classList.add("lose");
        banner.innerText = `✕ Out of lives — the word was "${this.wordString}".`;

        this.wordToGuess.forEach((char, idx) => {
          if (!this.guessed.includes(char)) {
            const tile = document.getElementById(`tile-${idx}`);
            tile.innerText = char;
            tile.classList.add("missed-reveal");
          }
        });
      }

      localStorage.setItem("mindkraft_hangman_streak", String(streak));
      updateStreakUI();
    }
  }

  function startNewGame() {
    document.querySelectorAll(".bodyPart").forEach(part => part.classList.add("hidden"));
    document.querySelectorAll(".life-pip").forEach(pip => {
      pip.classList.remove("lost");
      pip.classList.add("active");
    });

    const banner = document.getElementById("roundBanner");
    banner.classList.add("hidden");
    banner.innerText = "";

    activeGame = new Hangman();
    activeGame.init();
  }

  document.addEventListener("keydown", function (e) {
    if (!activeGame || activeGame.isOver) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const key = e.key.toUpperCase();
    if (/^[A-Z]$/.test(key)) {
      activeGame.guessLetter(key);
    }
  });

  document.getElementById("newGame").onclick = startNewGame;
  updateStreakUI();
  startNewGame();
};