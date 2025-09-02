import React, { useState } from 'react'
import "./Tablet.css";
import AuthModal from "./AuthModal";

function Tablet() {
  const [activeGame, setActiveGame] = useState(null); 
  const [targetNumber, setTargetNumber] = useState(null); // 🎯 game answer
  const [question, setQuestion] = useState(""); // 📝 for displaying math Q
 const [targetWord, setTargetWord] = useState(""); 
  const [spelledWord, setSpelledWord] = useState(""); 
    const [showModal, setShowModal] = useState(false);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("signup"); // "signup" or "login"

  const openModal = (mode) => {
    setModalMode(mode);
    setIsModalOpen(true);
  };

  const speak = (text) => {
    const speech = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(speech);
  };

  const numbers = Array.from({ length: 10 }, (_, i) => i + 1);
  const colors = [
    "red", "blue", "green", "orange", "purple",
    "teal", "brown", "pink", "gold", "gray"
  ];
  const alphabets = Array.from({ length: 26 }, (_, i) =>
    String.fromCharCode(65 + i)
  );

  // 🎯 Start Find Number Game
  const startFindNumberGame = () => {
    const randomNum = Math.floor(Math.random() * 10) + 1; // 1–10
    setTargetNumber(randomNum);
    setQuestion(`Find the number ${randomNum}`);
    speak(`Can you find the number ${randomNum}?`);
  };
// 🔤 Start Word Mode
  const startWordMode = () => {
    const words = ["CAT", "DOG", "APPLE", "BALL", "CAR", "SUN", "MOON"];
    const randomWord = words[Math.floor(Math.random() * words.length)];
    setTargetWord(randomWord);
    setSpelledWord("");
    setQuestion(`Spell the word: ${randomWord}`);
    speak(`Can you spell the word ${randomWord}?`);
  };
  
  // ➕ Start Addition Game
  const startAdditionGame = () => {
    let a, b, sum;
    do {
      a = Math.floor(Math.random() * 10) + 1;
      b = Math.floor(Math.random() * 10) + 1;
      sum = a + b;
    } while (sum > 10); // ✅ ensure result stays 1–10
    setTargetNumber(sum);
    setQuestion(`${a} + ${b} = ?`);
    speak(`What is ${a} plus ${b}?`);
  };

  // ➖ Start Subtraction Game
  const startSubtractionGame = () => {
    let a, b, diff;
    do {
      a = Math.floor(Math.random() * 10) + 1;
      b = Math.floor(Math.random() * 10) + 1;
      diff = a - b;
    } while (diff < 1 || diff > 10); // ✅ result between 1–10
    setTargetNumber(diff);
    setQuestion(`${a} - ${b} = ?`);
    speak(`What is ${a} minus ${b}?`);
  };

  // 🎯 Handle number click
  const handleNumberClick = (num) => {
    if (["findNumber", "addition", "subtraction"].includes(activeGame) && targetNumber !== null) {
      if (num === targetNumber) {
        speak("Yes, you are right!");
        setTargetNumber(null); // reset
        setQuestion(""); 
      } else {
        speak("Oops, try again!");
      }
    } else {
      speak(num.toString()); // normal mode
    }
  };
 // 🔤 Handle letter click
  const handleLetterClick = (letter) => {
    if (activeGame === "wordMode" && targetWord) {
      const newSpelled = spelledWord + letter;
      setSpelledWord(newSpelled);

      if (newSpelled === targetWord) {
        speak("Yes, you spelled it right!");
        setTargetWord("");
        setQuestion("");
        setSpelledWord("");
      } else if (!targetWord.startsWith(newSpelled)) {
        speak("Oops, try again!");
        setSpelledWord("");
      } else {
        speak(letter);
      }
    } else {
      speak(letter);
    }
  };

  return (
    <div className='tablet'>
      <div className='tablet-screen'>
      
        {/* {question && (
          <div className="question-box">
            <h2>{question}</h2>
          </div>
        )}  */}

        {/* Top Buttons */}
        <div className="top-buttons">
          <button
            className="btn yellow"
            onClick={() => {
              setActiveGame("findNumber");
              startFindNumberGame();
            }}
          >
            Find Number Game
          </button>

          <button
            className="btn yellow"
            onClick={() => {
              setActiveGame("addition");
              startAdditionGame();
            }}
          >
            Addition Game
          </button>

          <button
            className="btn yellow"
            onClick={() => {
              setActiveGame("subtraction");
              startSubtractionGame();
            }}
          >
            Subtraction Game
          </button>

        <button 
  className="btn yellow" 
  onClick={() => { 
    setActiveGame("wordMode"); 
    startWordMode(); 
  }}
>
  Word Mode
</button>


         {/* Buttons */}
      <button className="btn yellow" onClick={() => openModal("signup")}>
        Sign Up
      </button>
      <button className="btn yellow" onClick={() => openModal("login")}>
        Login
      </button>

      {/* Modal */}
      <AuthModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        mode={modalMode}
      />

        </div>

        {/* Numbers */}
        <div className="numbers-buttons">
          {numbers.map((num, index) => (
            <button
              key={num}
              className='circle-btn'
              style={{ background: colors[index] }}
              onClick={() => handleNumberClick(num)}
            >
              {num}
            </button>
          ))}
        </div>

        {/* Alphabets */}
        <div className="alphabet-buttons">
          {alphabets.map((letter) => (
            <button
              key={letter}
              className="square-btn"
              style={{ backgroundColor: "rgb(61, 157, 255)" }}
              onClick={() => speak(letter)}
            >
              {letter}
            </button>
          ))}
        </div>

        {/* Bottom Buttons
        <div className="top-buttons">
          <button className="btn pink" onClick={() => { speak("Let's start Spelling Mode"); setActiveGame("spelling"); }}>
            Spelling Mode
          </button>

          <button className="btn blue" onClick={() => { speak("Enjoy the Music Mode"); setActiveGame("music"); }}>
            Music Mode
          </button>

          <button className="btn green" onClick={() => { speak("Adjust your Volume Control"); setActiveGame("volume"); }}>
            Volume Control
          </button>

          <button className="btn purple" onClick={() => { speak("Welcome to Dictionary Mode"); setActiveGame("dictionary"); }}>
            Dictionary Mode
          </button>

          

          <button className="btn teal" onClick={() => { speak("Sing along in Song Mode"); setActiveGame("song"); }}>
            Song Mode
          </button>
        </div> */}
      </div>
    </div>
  )
}

export default Tablet;
