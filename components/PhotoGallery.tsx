"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const photos = [
  "/photos/IMG_0708.JPG",
  "/photos/IMG_0713.JPG",
  "/photos/IMG_0855.jpg",
  "/photos/IMG_0898.jpg",
  "/photos/IMG_1614.jpg",
  "/photos/IMG_1773.jpg",
  "/photos/IMG_3437.jpg",
  "/photos/IMG_3483.jpg",
  "/photos/nyc1.png",
  "/photos/IMG_3897.jpg",
  "/photos/IMG_4344.JPG",
  "/photos/IMG_4966.jpg",
  "/photos/IMG_5176.jpg",
  "/photos/IMG_5345.jpg",
  "/photos/IMG_5490.jpg",
  "/photos/IMG_8309.JPEG",
];

const loveMessages = [
  "Every moment with you is a treasure 💕",
  "You make my heart smile 💖",
  "My favorite place is next to you 🥰",
  "You're my person 💗",
  "Adventures are better with you ✨",
  "You light up my world 🌟",
  "Forever grateful for you 💝",
  "My best friend, my love 💞",
  "Every day is better because of you 🌸",
  "You're my happy place 💓",
  "I fall for you more each day 🦋",
  "You complete me 💘",
  "My heart is yours 💖",
  "You're simply the best 🌹",
  "Together is my favorite place to be 💕",
];

function PhotoCard({
  src,
  index,
  position
}: {
  src: string;
  index: number;
  position: "left" | "right" | "center";
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const positionClasses = {
    left: "mr-auto ml-4 md:ml-16",
    right: "ml-auto mr-4 md:mr-16",
    center: "mx-auto",
  };

  const animationClasses = {
    left: "translate-x-[-100px] opacity-0",
    right: "translate-x-[100px] opacity-0",
    center: "translate-y-[50px] opacity-0",
  };

  return (
    <div
      ref={ref}
      className={`
        relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-xl
        transition-all duration-700 ease-out
        ${positionClasses[position]}
        ${isVisible ? "translate-x-0 translate-y-0 opacity-100" : animationClasses[position]}
      `}
      style={{
        transitionDelay: `${index * 50}ms`,
        rotate: position === "left" ? "-3deg" : position === "right" ? "3deg" : "0deg"
      }}
    >
      <Image
        src={src}
        alt={`Memory ${index + 1}`}
        fill
        className="object-cover"
      />
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-transparent" />
    </div>
  );
}

function MessageBubble({
  message,
  position
}: {
  message: string;
  position: "left" | "right" | "center";
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const positionClasses = {
    left: "mr-auto ml-8 md:ml-24 text-left",
    right: "ml-auto mr-8 md:mr-24 text-right",
    center: "mx-auto text-center",
  };

  return (
    <div
      ref={ref}
      className={`
        py-8 transition-all duration-500
        ${positionClasses[position]}
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
      `}
    >
      <p className="text-xl md:text-2xl text-rose-600 font-medium italic">
        {message}
      </p>
    </div>
  );
}

export default function PhotoGallery() {
  const positions: ("left" | "right" | "center")[] = ["left", "right", "center"];

  // Create an interleaved array of photos and messages
  const content: { type: "photo" | "message"; data: string; position: "left" | "right" | "center" }[] = [];

  photos.forEach((photo, index) => {
    // Add photo
    content.push({
      type: "photo",
      data: photo,
      position: positions[index % 3],
    });

    // Add message after every 1-2 photos
    if (index % 2 === 0 && index < photos.length - 1) {
      const messageIndex = Math.floor(index / 2) % loveMessages.length;
      content.push({
        type: "message",
        data: loveMessages[messageIndex],
        position: positions[(index + 1) % 3],
      });
    }
  });

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-pink-100 via-rose-50 to-pink-100 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-rose-700 mb-4">
          Our Story
        </h2>
        <p className="text-center text-rose-500 mb-16 text-lg">
          A journey through our favorite moments 💝
        </p>

        {/* Scrolling photo journey */}
        <div className="flex flex-col gap-8 md:gap-12">
          {content.map((item, index) => (
            item.type === "photo" ? (
              <PhotoCard
                key={`photo-${index}`}
                src={item.data}
                index={index}
                position={item.position}
              />
            ) : (
              <MessageBubble
                key={`message-${index}`}
                message={item.data}
                position={item.position}
              />
            )
          ))}
        </div>

        {/* Final message */}
        <div className="text-center mt-16 py-8">
          <p className="text-2xl md:text-3xl text-rose-600 font-semibold">
            And this is just the beginning... 💖
          </p>
        </div>
      </div>
    </section>
  );
}
