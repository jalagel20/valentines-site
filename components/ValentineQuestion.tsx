"use client";

import { useState } from "react";
import Image from "next/image";

export default function ValentineQuestion() {
  const [noClickCount, setNoClickCount] = useState(0);
  const [saidYes, setSaidYes] = useState(false);

  // Button sizes grow with each No click
  const yesButtonScale = 1 + noClickCount * 0.3; // Grows faster
  const noButtonScale = Math.max(0.5, 1 - noClickCount * 0.1); // Shrinks

  // Different "No" button texts based on click count
  const noButtonTexts = [
    "No",
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not!",
    "You're breaking my heart!",
    "I'm gonna cry...",
    "You're joking right?",
    "Please? 🥺",
  ];

  const noButtonText = noButtonTexts[Math.min(noClickCount, noButtonTexts.length - 1)];

  const handleNoClick = () => {
    setNoClickCount((prev) => prev + 1);
  };

  const handleYesClick = async () => {
    // Send notification email (fire and forget - don't block the celebration)
    fetch("/api/notify", { method: "POST" }).catch(console.error);
    setSaidYes(true);
  };

  if (saidYes) {
    return (
      <section className="min-h-screen flex flex-col items-center justify-center px-4 py-16 bg-gradient-to-b from-rose-100 to-pink-200">
        <div className="text-center max-w-2xl mx-auto">
          {/* Celebration content */}
          <h2 className="text-4xl md:text-6xl font-bold text-rose-600 mb-8 pulse-love">
            Yay! 🎉💖
          </h2>

          {/* Celebration GIF - ilypenguin */}
          <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto mb-8 rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/gifs/ilypenguin.gif"
              alt="I love you penguin!"
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          <p className="text-2xl md:text-3xl text-rose-600 mb-4">
            I knew you&apos;d say yes!
          </p>
          <p className="text-xl text-rose-500 mb-6">
            I love you so much! 💕
          </p>

          {/* Weekend message */}
          <p className="text-2xl md:text-3xl text-rose-700 font-semibold mt-8">
            Looking forward to spending this weekend with you 💖
          </p>

          {/* Floating hearts celebration */}
          <div className="flex justify-center gap-2 mt-8">
            {["💖", "💕", "💗", "💓", "💝", "💘", "💖", "💕"].map((heart, i) => (
              <span
                key={i}
                className="text-3xl animate-bounce"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {heart}
              </span>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-16 bg-gradient-to-b from-rose-100 to-pink-200">
      <div className="text-center max-w-2xl mx-auto">
        {/* Flower GIF while asking */}
        <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto mb-8 rounded-2xl overflow-hidden shadow-xl">
          <Image
            src="/gifs/ilyflower.gif"
            alt="I love you flower"
            fill
            className="object-cover"
            unoptimized
          />
        </div>

        {/* The big question */}
        <h2 className="text-4xl md:text-5xl font-bold text-rose-700 mb-12">
          Will you be my Valentine? 💕
        </h2>

        {/* Buttons container */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          {/* Yes Button */}
          <button
            onClick={handleYesClick}
            className="btn-transition bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold py-4 px-12 rounded-full shadow-lg hover:shadow-xl hover:from-rose-600 hover:to-pink-600 active:scale-95"
            style={{
              transform: `scale(${yesButtonScale})`,
              fontSize: `${1 + noClickCount * 0.1}rem`,
            }}
          >
            Yes! 💖
          </button>

          {/* No Button */}
          <button
            onClick={handleNoClick}
            className="btn-transition bg-gray-300 text-gray-600 font-bold py-4 px-12 rounded-full shadow hover:bg-gray-400 active:scale-95"
            style={{
              transform: `scale(${noButtonScale})`,
              opacity: Math.max(0.4, 1 - noClickCount * 0.1),
            }}
          >
            {noButtonText}
          </button>
        </div>

        {/* Encouraging message after first no */}
        {noClickCount > 0 && (
          <p className="mt-8 text-rose-500 text-lg animate-pulse">
            Come on, you know you want to say yes! 😊
          </p>
        )}

        {/* Extra persuasion after multiple nos */}
        {noClickCount >= 3 && (
          <p className="mt-4 text-rose-600 text-xl font-semibold">
            The Yes button is getting bigger... it&apos;s a sign! ✨
          </p>
        )}
      </div>
    </section>
  );
}
