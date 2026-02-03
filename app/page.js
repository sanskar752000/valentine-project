"use client";

import { useState, useEffect } from "react";

// Floating hearts background component
function FloatingHearts() {
  const hearts = ["💕", "💖", "💗", "💓", "💝", "💘", "❤️", "🩷", "🤍", "💐", "🌹"];
  const [heartElements, setHeartElements] = useState([]);

  useEffect(() => {
    const elements = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      heart: hearts[Math.floor(Math.random() * hearts.length)],
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 10}s`,
      duration: `${10 + Math.random() * 10}s`,
      size: `${20 + Math.random() * 20}px`,
    }));
    setHeartElements(elements);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {heartElements.map((h) => (
        <span
          key={h.id}
          className="floating-heart"
          style={{
            left: h.left,
            animationDelay: h.delay,
            animationDuration: h.duration,
            fontSize: h.size,
          }}
        >
          {h.heart}
        </span>
      ))}
    </div>
  );
}

// Confetti celebration component
function Confetti() {
  const colors = ["#ec4899", "#f472b6", "#f9a8d4", "#fbbf24", "#a78bfa", "#34d399", "#fb7185", "#ff6b6b"];
  const [confettiPieces, setConfettiPieces] = useState([]);

  useEffect(() => {
    const pieces = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: `${Math.random() * 3}s`,
      duration: `${2 + Math.random() * 2}s`,
      size: `${8 + Math.random() * 8}px`,
      rotation: `${Math.random() * 360}deg`,
    }));
    setConfettiPieces(pieces);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {confettiPieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: p.left,
            bottom: "-20px",
            backgroundColor: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
            width: p.size,
            height: p.size,
            borderRadius: Math.random() > 0.5 ? "50%" : "0",
            transform: `rotate(${p.rotation})`,
          }}
        />
      ))}
    </div>
  );
}

// Celebration screen when they say yes
function CelebrationScreen() {
  return (
    <div className="celebration-bg min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden">
      <Confetti />

      {/* Massive hearts rain */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 30 }, (_, i) => (
          <span
            key={i}
            className="floating-heart"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
              fontSize: `${30 + Math.random() * 40}px`,
            }}
          >
            {["💕", "💖", "💗", "💓", "💝", "💘", "❤️", "🩷"][Math.floor(Math.random() * 8)]}
          </span>
        ))}
      </div>

      <div className="glass-card rounded-3xl p-12 md:p-16 text-center z-10 max-w-2xl mx-auto">
        <div className="heartbeat inline-block mb-8">
          <span className="text-8xl md:text-9xl">💖</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-gradient-love mb-6">
          YAAAY!
        </h1>

        <h2 className="text-2xl md:text-4xl font-semibold text-pink-700 mb-6">
          I knew you&apos;d say YES! 🥹
        </h2>

        <p className="text-xl md:text-2xl text-pink-600 mb-8 leading-relaxed">
          You just made me the happiest person ever!
          <br />
          Can&apos;t wait to celebrate our love together! 💕
        </p>

        <div className="flex flex-wrap justify-center gap-4 text-5xl bounce">
          <span>🌹</span>
          <span style={{ animationDelay: "0.1s" }}>💐</span>
          <span style={{ animationDelay: "0.2s" }}>🍫</span>
          <span style={{ animationDelay: "0.3s" }}>💝</span>
          <span style={{ animationDelay: "0.4s" }}>🥂</span>
        </div>

        <div className="mt-10 p-6 bg-white/30 rounded-2xl">
          <p className="text-lg text-pink-700 font-medium">
            💌 Mark your calendar: February 14th is OUR day! 💌
          </p>
        </div>
      </div>
    </div>
  );
}

// Main Valentine proposal component
export default function Home() {
  const [noClickCount, setNoClickCount] = useState(0);
  const [saidYes, setSaidYes] = useState(false);
  const [shaking, setShaking] = useState(false);

  const noMessages = [
    "No 😢",
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you being serious?",
    "This is so sad 😭",
    "Okay fine, I'll just cry...",
    "Please? 🥺",
    "Pretty please? 🙏",
    "With a cherry on top? 🍒",
    "I'll be very sad! 😿",
  ];

  const handleNoClick = () => {
    setNoClickCount((prev) => Math.min(prev + 1, noMessages.length - 1));
    setShaking(true);
    setTimeout(() => setShaking(false), 500);
  };

  const handleYesClick = () => {
    setSaidYes(true);
  };

  if (saidYes) {
    return <CelebrationScreen />;
  }

  // Calculate Yes button size based on no clicks
  const yesButtonSize = 1 + noClickCount * 0.15;
  const yesPadding = 24 + noClickCount * 4;
  const yesFontSize = 18 + noClickCount * 2;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 relative">
      <FloatingHearts />

      <div className="glass-card rounded-3xl p-8 md:p-12 text-center z-10 max-w-xl mx-auto">
        {/* Animated heart */}
        <div className="heartbeat inline-block mb-6">
          <span className="text-7xl md:text-8xl">💝</span>
        </div>

        {/* Main question */}
        <h1 className="text-3xl md:text-5xl font-bold text-gradient mb-4 leading-tight">
          Will You Be My
          <br />
          Valentine?
        </h1>

        <p className="text-lg md:text-xl text-pink-700 mb-8 font-medium">
          ✨ You make my heart skip a beat ✨
        </p>

        {/* Buttons container */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          {/* YES Button - grows with each "No" click */}
          <button
            onClick={handleYesClick}
            className={`btn-yes cursor-pointer ${noClickCount > 0 ? "pulse" : ""}`}
            style={{
              transform: `scale(${yesButtonSize})`,
              padding: `${yesPadding}px ${yesPadding * 2}px`,
              fontSize: `${yesFontSize}px`,
              zIndex: 10,
            }}
          >
            YES! 💖
          </button>

          {/* NO Button - shows escalating messages */}
          <button
            onClick={handleNoClick}
            className={`btn-no cursor-pointer ${shaking ? "shake" : ""}`}
            style={{
              padding: "16px 32px",
              fontSize: "16px",
              opacity: Math.max(0.3, 1 - noClickCount * 0.1),
            }}
          >
            {noMessages[noClickCount]}
          </button>
        </div>

        {/* Hint message after a few "No" clicks */}
        {noClickCount >= 3 && noClickCount < 8 && (
          <p className="mt-8 text-pink-600 text-sm md:text-base animate-pulse">
            Psst... the right answer is getting bigger! 👀
          </p>
        )}

        {noClickCount >= 8 && (
          <p className="mt-8 text-pink-700 text-base md:text-lg font-semibold">
            Come on, you know you want to say YES! 🥹💕
          </p>
        )}
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-4 left-4 text-3xl opacity-70">🌹</div>
      <div className="absolute bottom-4 right-4 text-3xl opacity-70">💐</div>
      <div className="absolute top-4 left-4 text-3xl opacity-70">💕</div>
      <div className="absolute top-4 right-4 text-3xl opacity-70">✨</div>
    </div>
  );
}
