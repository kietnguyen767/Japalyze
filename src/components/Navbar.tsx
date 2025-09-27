"use client";
import Link from "next/link";
import { BookOpen, Star, MessageSquare, Info, User, UserPlus } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full bg-bgStart px-6 py-4 z-50 shadow-md">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                        <BookOpen className="w-5 h-5 text-white m-1.5" />
                    </div>
                    <Link href="/" className="text-xl font-bold text-white">
                        JapaLyze
                    </Link>
                </div>

                {/* Menu */}
                <div className="hidden md:flex items-center space-x-6 text-gray-200">
                    <Link href="/features" className="flex items-center gap-2 hover:text-white">
                        <Star size={16} className="text-gray-400" /> Tính năng
                    </Link>
                    <Link href="/pricing" className="flex items-center gap-2 hover:text-white">
                        <MessageSquare size={16} className="text-gray-400" /> Gói dịch vụ
                    </Link>
                    <Link href="/testimonials" className="flex items-center gap-2 hover:text-white">
                        <Info size={16} className="text-gray-400" /> Đánh giá
                    </Link>
                    <Link href="/" className="flex items-center gap-2 hover:text-white">
                        <BookOpen size={16} className="text-gray-400" /> Giới thiệu
                    </Link>
                </div>

                {/* Auth Buttons */}
                <div className="flex items-center space-x-4">
                    <button className="flex items-center gap-2 text-gray-200 hover:text-white">
                        <User size={16} className="text-gray-400" /> Đăng nhập
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:opacity-90">
                        <UserPlus size={16} /> Đăng ký
                    </button>
                </div>
            </div>
        </nav>
    );
}
