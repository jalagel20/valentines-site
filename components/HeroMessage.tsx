"use client";

import Image from "next/image";

export default function HeroMessage() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-16 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/photos/IMG_3891.JPG"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-pink-200/80 via-rose-100/70 to-pink-200/80" />
      </div>

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        {/* Floating hearts decoration */}
        <div className="flex justify-center gap-4 mb-8">
          <span className="text-5xl heart-float" style={{ animationDelay: "0s" }}>
            💕
          </span>
          <span className="text-6xl heart-float" style={{ animationDelay: "0.5s" }}>
            💖
          </span>
          <span className="text-5xl heart-float" style={{ animationDelay: "1s" }}>
            💕
          </span>
        </div>

        {/* Main greeting */}
        <h1 className="text-4xl md:text-6xl font-bold text-rose-700 mb-6 drop-shadow-lg">
          Dear Grecher,
        </h1>

        {/* Romantic message */}
        <p className="text-xl md:text-2xl text-rose-700 mb-8 leading-relaxed drop-shadow-md">
          I know I fall short with letters, but I wanted to find a new way to tell you how much I love you.
          You are the best thing that has ever happened to me, there are so many things I love about you.
          Valentines Day is a special day for us, and I wanted to do something special for you.
          You deal with me at my worst and still give me your best.
          I am convinced God brought us together because of how much good you have done for me.
          Every day that goes by I fall deeper in love with you.
          You are my everything, and I want to keep working to improve who I am for you.
          With love, I made this for you… 
          P.S - You will still get hand written letters as well.
        </p>
        
        <p className="text-lg md:text-xl text-rose-600 italic drop-shadow-md">
          I have something important to ask you...
        </p>

        {/* Scroll indicator */}
        <div className="mt-12 animate-bounce">
          <span className="text-3xl">👇</span>
        </div>
      </div>
    </section>
  );
}
