// ------Hangman Game------ 


// Keep track of total wins and losses across games

let totalWins = 0;
let totalLosses = 0;

// Function that plays one round of Hangman

function playHangman() 
{

  // Available words list

  const words = ["apple", "banana", "orange", "grape", "lemon", "peach", "melon", "mango"];
  
  // Choose random word

  const secretWord = words[Math.floor(Math.random() * words.length)];

  // Ask player for difficulty level

  let level = prompt("Choose difficulty: Easy, Medium or Hard").toLowerCase();

  let attemptsLeft;

  if (level === "easy") attemptsLeft = 8;

  else if (level === "medium") attemptsLeft = 6;

  else attemptsLeft = 4; // Hard by default

  // Initialize word and guessed letters

  let guessedWord = Array(secretWord.length).fill("_");

  let guessedLetters = [];

  let hintUsed = false;

  alert(`Welcome to Hangman! Guess the secret fruit word.\nDifficulty: ${level.toUpperCase()}`);

  // Game loop

  while (attemptsLeft > 0 && guessedWord.includes("_")) 
    {

    // Display current game state

    let userGuess = prompt(
      `Word: ${guessedWord.join(" ")}\nAttempts left: ${attemptsLeft}\nUsed letters: ${guessedLetters.join(", ")}\n\nEnter one letter (or type "hint" to reveal a letter):`
    );

    // If user cancels game

    if (userGuess === null) 
    {
      alert("Game cancelled. Goodbye!");
      return;
    }

    // Clean input

    userGuess = userGuess.toLowerCase().trim();

    // If user asks for a hint

    if (userGuess === "hint") 
    {
      if (hintUsed) 
      {
        alert("You already used your hint this round!");
        continue;
      }

      hintUsed = true;

      attemptsLeft--; // penalty

      let randomIndex;

      do 
      {
        randomIndex = Math.floor(Math.random() * secretWord.length);

      } 

      while (guessedWord[randomIndex] !== "_");

      guessedWord[randomIndex] = secretWord[randomIndex];

      alert(`Hint used! The letter "${secretWord[randomIndex]}" was revealed.`);

      continue;
    }

    // Validate user input

    if (!/^[a-z]$/.test(userGuess)) 
    {
      alert("Please enter only one letter (a-z).");

      continue;
    }

    // Check if letter already guessed

    if (guessedLetters.includes(userGuess)) 
    {
      alert("You already tried that letter. Choose another one.");

      continue;
    }

    // Add to guessed letters

    guessedLetters.push(userGuess);

    // Check letter in word

    let correctGuess = false;

    for (let i = 0; i < secretWord.length; i++) 
    {
      if (secretWord[i] === userGuess) 
      {
        guessedWord[i] = userGuess;

        correctGuess = true;
      }
    }

    // Feedback to player

    if (correctGuess) 
    {
      alert(`Good job! The letter "${userGuess}" is in the word.`);

    } 
      else 
    {
      attemptsLeft--;

      alert(`Sorry! The letter "${userGuess}" is not in the word.`);
    }
  }

  // Check result

    if (!guessedWord.includes("_")) 

  {
    alert(`🎉 Congratulations! You guessed the word: ${secretWord}`);

    totalWins++;
} 

  else 
  {
    alert(`💀 You lost! The correct word was: ${secretWord}`);
    
    totalLosses++;
  }

  // Show game summary

  let totalGames = totalWins + totalLosses;

  let winRate = Math.round((totalWins / totalGames) * 100);

  alert(`Games won: ${totalWins}\nGames lost: ${totalLosses}\nWin rate: ${winRate}%`);

  // Ask to play again

  let playAgain = confirm("Do you want to play again?");

  if (playAgain) 
  {
    playHangman();
  } 
  else 
  {
    alert("Thanks for playing! See you next time!");
  }
}

// Start the game
playHangman();