"use client";

import { ChevronLeft, ChevronRight, Instagram, Twitter, Facebook, Youtube } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function BottomSection({ nextSlide, prevSlide }) {

    return (
        <section className="px-6 py-8 lg:px-12">
            <div className="relative max-w-7xl mx-auto">

                {/* ✅ SLIDER NAVIGATION - SELALU DI BAWAH TENGAH */}
                <div className=" fixed bottom-18 sm:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 sm:gap-3 z-50 "
                >
                    <motion.button
                        onClick={prevSlide}
                        className="cursor-pointer w-12 h-12 rounded-full bg-white/60 backdrop-blur-md shadow-lg shadow-emerald-900/10 flex items-center justify-center text-emerald-900 hover:bg-white hover:shadow-xl"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </motion.button>

                    <motion.button
                        onClick={nextSlide}
                        className="cursor-pointer w-12 h-12 rounded-full bg-emerald-900 text-white shadow-xl shadow-emerald-900/20 flex items-center justify-center hover:bg-emerald-800 hover:shadow-2xl"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </motion.button>
                </div>

                {/* ✅ SOCIAL MEDIA ICONS - SELALU DI BAWAH KANAN */}
                <div className=" fixed bottom-6 sm:bottom-8 right-4 sm:right-8 flex items-center gap-2 sm:gap-3 z-50 ">

                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <Link
                            href={'https://www.instagram.com/smt.samoto/'}
                            target="_blank"
                            className="w-11 h-11 cursor-pointer rounded-full bg-white/60 backdrop-blur-md shadow-lg shadow-emerald-900/5 flex items-center justify-center text-emerald-900 hover:bg-white hover:text-pink-600">
                            <Instagram className="w-5 h-5" />
                        </Link>
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 2, delay: 0.3, repeat: Infinity }}
                    >
                        <Link
                            href={'https://www.youtube.com/@samotosmtpowerofficial'}
                            target="_blank"
                            className="w-11 h-11 cursor-pointer rounded-full bg-white/60 backdrop-blur-md shadow-lg shadow-emerald-900/5 flex items-center justify-center text-emerald-900 hover:bg-white hover:text-blue-500" >
                            <Youtube className="w-5 h-5" />
                        </Link>
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 2, delay: 0.6, repeat: Infinity }}
                    >
                        <Link
                            href={'https://www.facebook.com/people/SMT/100068256656382/'}
                            target="_blank"
                            className="w-11 h-11 cursor-pointer rounded-full bg-white/60 backdrop-blur-md shadow-lg shadow-emerald-900/5 flex items-center justify-center text-emerald-900 hover:bg-white hover:text-blue-600" >
                            <Facebook className="w-5 h-5" />
                        </Link>
                    </motion.div>
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 2, delay: 0.9, repeat: Infinity }}
                    >
                        <Link
                            href={'https://www.tiktok.com/@smt.samoto'}
                            target="_blank"
                            className="w-11 h-11 cursor-pointer rounded-full bg-white/60 backdrop-blur-md shadow-lg shadow-emerald-900/5 flex items-center justify-center text-emerald-900 hover:bg-white hover:text-blue-600" >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                className="w-5 h-5"
                                viewBox="0 0 448 512">
                                <path d="M448.5 209.9c-44 .1-87-13.6-122.8-39.2l0 178.7c0 33.1-10.1 65.4-29 92.6s-45.6 48-76.6 59.6-64.8 13.5-96.9 5.3-60.9-25.9-82.7-50.8-35.3-56-39-88.9 2.9-66.1 18.6-95.2 40-52.7 69.6-67.7 62.9-20.5 95.7-16l0 89.9c-15-4.7-31.1-4.6-46 .4s-27.9 14.6-37 27.3-14 28.1-13.9 43.9 5.2 31 14.5 43.7 22.4 22.1 37.4 26.9 31.1 4.8 46-.1 28-14.4 37.2-27.1 14.2-28.1 14.2-43.8l0-349.4 88 0c-.1 7.4 .6 14.9 1.9 22.2 3.1 16.3 9.4 31.9 18.7 45.7s21.3 25.6 35.2 34.6c19.9 13.1 43.2 20.1 67 20.1l0 87.4z" />
                            </svg>
                        </Link>
                    </motion.div>

                </div>

            </div>
        </section>
    );
}
