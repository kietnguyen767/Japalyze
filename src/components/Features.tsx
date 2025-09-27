"use client";
import { BookOpen, Target, Volume2, Zap, Languages } from "lucide-react";

import { Book, Headphones, StickyNote, LayoutDashboard, MessageCircle } from "lucide-react";

export default function Features() {
    return (
        <section className="bg-[#0a0f2d] text-white py-16 px-6">
            <div className="max-w-6xl mx-auto space-y-16">

                {/* Giới thiệu */}
                <div>
                    <h2 className="flex items-center gap-3 text-3xl font-bold mb-6"><BookOpen size={24} className="text-gray-400" /> Giới thiệu</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Học tập theo mục tiêu */}
                        <div className="bg-[#111827] p-6 rounded-2xl space-y-4 border border-gray-700">
                            <h3 className="flex items-center gap-2 text-lg font-semibold"><Target size={18} className="text-gray-400" /> Học tập theo mục tiêu</h3>
                            <p className="text-gray-400 text-sm">
                                Chọn mục tiêu học phù hợp để hệ thống cá nhân hóa nội dung và nhịp học.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <button className="px-4 py-2 rounded-lg bg-[#0a0f2d] hover:bg-gray-700 text-sm">
                                    JLPT N5–N2
                                </button>
                                <button className="px-4 py-2 rounded-lg bg-[#0a0f2d] hover:bg-gray-700 text-sm">
                                    Du lịch
                                </button>
                                <button className="px-4 py-2 rounded-lg bg-[#0a0f2d] hover:bg-gray-700 text-sm">
                                    Giao tiếp hằng ngày
                                </button>
                            </div>
                        </div>

                        {/* Biểu ngữ điểm nổi bật */}
                        <div className="bg-[#111827] p-6 rounded-2xl space-y-4 border border-gray-700">
                            <h3 className="flex items-center gap-2 text-lg font-semibold"><Headphones size={18} className="text-gray-400" /> Biểu ngữ điểm nổi bật</h3>
                            <p className="text-gray-400 text-sm">
                                Vùng giữ chỗ cho carousel để tích hợp sau.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0a0f2d]">
                                    <Headphones size={16} /> <span>Âm thanh + văn bản</span>
                                </div>
                                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0a0f2d]">
                                    <StickyNote size={16} /> <span>Thẻ ghi nhớ AI</span>
                                </div>
                                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0a0f2d]">
                                    <LayoutDashboard size={16} /> <span>Dashboard trực quan</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tính năng cốt lõi */}
                <div>
                    <h2 className="flex items-center gap-3 text-3xl font-bold mb-6"><Zap size={24} className="text-gray-400" /> Tính năng cốt lõi</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Card 1 */}
                        <div className="bg-[#111827] p-6 rounded-2xl space-y-4 border border-gray-700">
                            <h3 className="flex items-center gap-2 text-lg font-semibold"><Languages size={18} className="text-gray-400" /> JP ⇆ VI + giải thích</h3>
                            <p className="text-gray-400 text-sm">
                                Dịch văn bản & âm thanh; làm nổi bật cấu trúc, sắc thái, biến thể câu.
                            </p>
                            <div className="flex flex-col gap-3">
                                <button className="px-4 py-2 rounded-lg bg-[#0a0f2d] hover:bg-gray-700 text-sm">
                                    Highlight ngữ pháp
                                </button>
                                <button className="px-4 py-2 rounded-lg bg-[#0a0f2d] hover:bg-gray-700 text-sm">
                                    Tạo thẻ từ câu
                                </button>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-[#111827] p-6 rounded-2xl space-y-4 border border-gray-700">
                            <h3 className="flex items-center gap-2 text-lg font-semibold"><Target size={18} className="text-gray-400" /> Lộ trình cá nhân hóa</h3>
                            <p className="text-gray-400 text-sm">
                                Tự động đề xuất từ vựng, ngữ pháp, bài đọc theo cấp độ N5–N2.
                            </p>
                            <div className="flex flex-col gap-3">
                                <button className="px-4 py-2 rounded-lg bg-[#0a0f2d] hover:bg-gray-700 text-sm">
                                    Lịch ôn tập thông minh
                                </button>
                                <button className="px-4 py-2 rounded-lg bg-[#0a0f2d] hover:bg-gray-700 text-sm">
                                    Mục tiêu tuần
                                </button>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-[#111827] p-6 rounded-2xl space-y-4 border border-gray-700">
                            <h3 className="flex items-center gap-2 text-lg font-semibold"><MessageCircle size={18} className="text-gray-400" /> Nhập vai tự nhiên</h3>
                            <p className="text-gray-400 text-sm">
                                Miễn phí: 3–5 kịch bản cơ bản. Cao cấp: ngữ cảnh không giới hạn, phản hồi AI.
                            </p>
                            <div className="flex flex-col gap-3">
                                <button className="px-4 py-2 rounded-lg bg-[#0a0f2d] hover:bg-gray-700 text-sm">
                                    Chấm phát âm tức thì
                                </button>
                                <button className="px-4 py-2 rounded-lg bg-[#0a0f2d] hover:bg-gray-700 text-sm">
                                    Hỗ trợ dịch cho người mới
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
