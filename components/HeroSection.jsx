import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import Link from "next/link";

export default function HeroSection({ active, sliderData, setIsAnimating }) {


    const x = useMotionValue(120); // posisi awal dari kanan
    const blur = useTransform(x, [120, 0], ["blur(20px)", "blur(0px)"]);

    return (
        <section className=" relative w-full h-[600px] sm:h-[650px] lg:h-[665px] pt-24 sm:pt-28 lg:pt-32 pb-16 lg:pb-20 overflow-hidden "
        >
            {/* LEFT TEXT (ABSOLUTE, TIDAK GANGGU ELEMEN LAIN) */}
            <div className="absolute z-30 left-4 right-4 top-20 max-w-full lg:left-56 lg:top-40 lg:max-w-[750px]">

                {/* TEXT BLOCK */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={sliderData[active].title}
                        onAnimationStart={() => setIsAnimating(true)}
                        onAnimationComplete={() => setIsAnimating(false)}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="flex flex-col gap-3"
                    >
                        <h1 className=" text-white font-montserrat font-bold leading-tight text-[28px] sm:text-[32px] lg:text-[46px] text-center lg:text-left [text-shadow:0_0_15px_rgba(255,255,255,0.8)] ">
                            {sliderData[active].title} <br />
                            {sliderData[active].title2}
                        </h1>

                        <p className="text-white text-xs sm:text-sm font-medium leading-relaxed max-w-full lg:max-w-[400px] text-center lg:text-left">
                            {sliderData[active].subtitle}
                        </p>

                        <div className="flex flex-col gap-2 items-center lg:items-start">
                            <div className="px-2 py-1 bg-white/20 text-white rounded-full backdrop-blur-sm w-fit border-2 border-white/40">
                                {sliderData[active].input}
                            </div>
                            <div className="px-2 py-1 bg-white/20 text-white rounded-full backdrop-blur-sm w-fit border-2 border-white/40">
                                {sliderData[active].output}
                            </div>
                            <div className="px-2 py-1 bg-white/20 text-white rounded-full backdrop-blur-sm w-fit border-2 border-white/40">
                                {sliderData[active].eff}
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* BUTTON — TIDAK TERPENGARUH TEKS */}
                <motion.div
                    key={sliderData[active].buy}   // supaya ikut animasi ketika slide berubah
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 40, scale: 0.9 }}
                    transition={{
                        duration: 0.6,
                        ease: [0.16, 0.84, 0.44, 1], // slow start → fast end (smooth)
                    }}
                    className=" absolute left-1/2 -translate-x-1/2 top-[400px] lg:left-0 lg:translate-x-0 lg:top-[330px] ">
                    <Link className="relative"
                        target="_blank"
                        href={'https://wa.me/+6281188802613'}>
                        <div className="w-[320px] h-[100px] relative">
                            <Image
                                src={sliderData[active].buy}
                                alt="Buy Button"
                                fill
                                className="object-contain cursor-pointer"
                            />
                        </div>
                    </Link>

                </motion.div>

            </div>

            {/* CENTER PRODUCT — BERADA DI TENGAH SESUNGGUHNYA */}
            <div className=" absolute left-1/2 top-[75%] -translate-x-1/2 -translate-y-1/2 z-20 " >
                <AnimatePresence mode="wait">
                    <motion.div
                        key={sliderData[active].main}// gambar baru dari bawah
                        onAnimationStart={() => setIsAnimating(true)}
                        onAnimationComplete={() => setIsAnimating(false)}
                        initial={{
                            opacity: 0,
                            x: 110,
                            scale: 0.85,  // 👉 blur hanya DI AWAL
                        }}
                        animate={{
                            opacity: 1,
                            x: 0,      // posisi normal
                            y: 0,
                            scale: 1
                        }}
                        exit={{
                            opacity: 0,
                            x: -220,   // 👈 geser ke kiri
                            y: 120,    // 👇 turun ke bawah
                            scale: 0.95
                        }}

                        transition={{
                            duration: 0.35,      // 🟢 khusus initial ➜ animate
                            ease: [0.4, 0, 0.2, 1],

                            exit: {
                                duration: 0.6,  // 🟡 khusus exit
                                ease: [0.4, 0, 1, 0.95]
                            }
                        }}

                        className="relative w-[220px] h-[220px] sm:w-[300px] sm:h-[300px] lg:w-[400px] lg:h-[400px]"
                    >
                        <Image
                            src={sliderData[active].main}
                            alt="Main Product"
                            fill
                            className="object-contain drop-shadow-2xl"
                        />
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* RIGHT PRODUCT — IKUT GERAK KE KANAN BESAR */}
            <div className="absolute right-24 bottom-8 z-20 hidden lg:block">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={sliderData[active].right}
                        onAnimationStart={() => setIsAnimating(true)}
                        onAnimationComplete={() => setIsAnimating(false)}
                        initial={{
                            opacity: 0,
                            x: 0,
                            scale: 0.95,
                            filter: "blur(20px)",
                            transition: { duration: 0.1 }
                        }}

                        animate={{
                            opacity: 1,
                            x: 0,
                            scale: 1,
                            filter: "blur(5px)",
                            transition: { duration: 0.2 }   // 👉 setelah masuk jadi jelas
                        }}

                        exit={{
                            opacity: 0,
                            x: -490,
                            y: 1,
                            scale: 0.95,
                            filter: "blur(0px)",
                            transition: { duration: 0.8 }
                        }}


                        className="relative w-[300px] h-[300px]"
                    >
                        <Image
                            src={sliderData[active].right}
                            alt="Right Product"
                            fill
                            className="object-contain"
                        />
                    </motion.div>
                </AnimatePresence>

            </div>


        </section>

    );
}
