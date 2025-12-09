"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import BottomSection from "@/components/BottomSection";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  const canvasRef = useRef(null);
  const [active, setActive] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const sliderData = [
    {
      background: "/images/background.png",
      main: "/images/product-servo.png",
      right: "/images/productsr.png",
      title: "STABILIZER",
      title2: "SERVO MOTOR TECHNOLOGY",
      subtitle: "Stabilizer dengan presisi tinggi untuk voltase paling stabil, ideal untuk perangkat yang butuh akurasi maksimal.",
      input: "Input Voltage 130V-250V",
      output: "Output Voltage 220V±3%",
      eff: "Efficiency > 95%",
      buy: "/images/buy-ijo.png"
    },
    {
      background: "/images/background1.png",
      main: "/images/productsr.png",
      right: "/images/product-stc.png",
      title: "STABILIZER",
      title2: "RELAY TECHNOLOGY",
      subtitle: "Solusi paling tangguh untuk daerah dengan voltase ekstrem, respons cepat menjaga perangkat tetap aman.",
      input: "Input Voltage 45V/95V-280V",
      output: "Output Voltage  220V±10%",
      eff: "Efficiency > 95%",
      buy: "/images/buy.png"
    },
    {
      background: "/images/background.png",
      main: "/images/product-stc.png",
      right: "/images/product-servo.png",
      title: "STABILIZER",
      title2: "TRIAC CONTROL TECHNOLOGY",
      subtitle: "Stabilizer modern dengan kontrol digital yang halus dan akurat, memberikan stabilitas konsisten tanpa jeda.",
      input: "Input Voltage 95V-250V",
      output: "Output Voltage 220V±5%",
      eff: "Efficiency > 95%",
      buy: "/images/buy-ijo.png"
    },

  ];

  const nextSlide = () => {
    if (isAnimating) return;
    setActive((prev) => (prev + 1) % sliderData.length);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setActive((prev) =>
      prev === 0 ? sliderData.length - 1 : prev - 1
    );
  };
  const canvasBackRef = useRef(null);
  const canvasMidRef = useRef(null);
  const canvasFrontRef = useRef(null);
  function createSnow(canvas, count, sizeRange, speedRange, blur = false) {
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const snowflakes = [];
    for (let i = 0; i < count; i++) {
      snowflakes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * sizeRange[1] + sizeRange[0],
        speed: Math.random() * speedRange[1] + speedRange[0],
        drift: Math.random() * 1.5,
        opacity: Math.random() * 0.8 + 0.2,
      });
    }

    let wind = 0; // current wind
    let windTarget = 0; // smooth transition target

    // Random wind every few seconds
    setInterval(() => {
      windTarget = Math.random() * 2 - 1; // -1 to +1 (left & right)
    }, Math.random() * 4000 + 4000);

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // smooth wind transition
      wind += (windTarget - wind) * 0.01;

      snowflakes.forEach((flake) => {
        ctx.beginPath();

        if (blur) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = "rgba(255,255,255,0.8)";
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${flake.opacity})`;
        ctx.fill();

        flake.y += flake.speed;
        flake.x += Math.sin(flake.y / 25) * flake.drift + wind;

        if (flake.y > canvas.height) {
          flake.y = -10;
          flake.x = Math.random() * canvas.width;
        }
      });

      requestAnimationFrame(animate);
    }

    animate();
  }

  useEffect(() => {
    if (!canvasBackRef.current || !canvasMidRef.current || !canvasFrontRef.current)
      return;

    // BACK: kecil & halus
    createSnow(canvasBackRef.current, 120, [0.5, 1.5], [0.2, 0.5]);

    // MID: normal
    createSnow(canvasMidRef.current, 90, [1.5, 2.5], [0.4, 0.8]);

    // FRONT: besar, cepat, ada blur
    createSnow(canvasFrontRef.current, 60, [2.5, 4.5], [0.8, 1.4], true);

    const resize = () => {
      canvasBackRef.current.width = window.innerWidth;
      canvasBackRef.current.height = window.innerHeight;

      canvasMidRef.current.width = window.innerWidth;
      canvasMidRef.current.height = window.innerHeight;

      canvasFrontRef.current.width = window.innerWidth;
      canvasFrontRef.current.height = window.innerHeight;
    };

    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* BACK SNOW */}
      <canvas
        ref={canvasBackRef}
        className="absolute inset-0 pointer-events-none z-[5]"
      ></canvas>

      {/* MID SNOW */}
      <canvas
        ref={canvasMidRef}
        className="absolute inset-0 pointer-events-none z-[15]"
      ></canvas>

      {/* FRONT SNOW */}
      <canvas
        ref={canvasFrontRef}
        className="absolute inset-0 pointer-events-none z-[35]"
      ></canvas>

      {/* Background Image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={sliderData[active].background}
          initial={{ scale: 1.05 }}      // sedikit zoom
          animate={{ scale: 1 }}         // normal
          exit={{ scale: 1.05 }}         // zoom lagi, bukan hilang
          transition={{
            duration: 0.32,
            ease: [0.16, 0.84, 0.44, 1]  // smooth & premium
          }}
          className="absolute inset-0 -z-10"
        >
          <Image
            src={sliderData[active].background}
            alt="Background"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
      </AnimatePresence>


      {/* Overlay biar teks tetap terbaca */}
      <div className="absolute inset-0-z-10"></div>

      {/* Main Content */}
      <div className="relative z-20">
        <Header />
        <HeroSection active={active} sliderData={sliderData} setIsAnimating={setIsAnimating} />
        <BottomSection nextSlide={nextSlide} prevSlide={prevSlide} />
      </div>

    </div>

  );
}
