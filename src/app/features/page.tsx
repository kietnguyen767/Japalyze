// src/app/features/page.tsx
"use client";

import Link from "next/link";
import {
    BookOpen,
    Mic,
    Languages,
    StickyNote,
    MessageCircle,
    Target,
} from "lucide-react";

export default function FeaturesPage() {
    return (
        <div className="min-h-screen bg-bgStart text-white">
            <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">

                {/* ==============================
            PHẦN HEADER
        ============================== */}
                <div className="text-center mb-10">
                    <h1 className="flex items-center justify-center gap-3 text-3xl font-bold">
                        <BookOpen size={32} className="text-gray-400" />
                        Tính năng học tập thông minh
                    </h1>
                    <p className="mt-2 text-gray-400">
                        Dựa vào AI để dịch, phân tích, luyện nói và xây dựng lộ trình JLPT cá nhân hóa.
                    </p>

                    {/* Nút menu điều hướng */}
                    <div className="mt-6 flex justify-center gap-4">
                        {/* Dịch JP -> VI */}
                        <Link href="/translate">
                            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700">
                                <Languages size={16} /> Dịch JP → VI
                            </button>
                        </Link>

                        <Link href="/flashcards">
                            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600">
                                <StickyNote size={16} /> Thẻ ghi nhớ
                            </button>
                        </Link>
                        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600">
                            <MessageCircle size={16} /> Role-play
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600">
                            <Mic size={16} /> Luyện nói
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600">
                            <Target size={16} /> Lộ trình cá nhân
                        </button>
                    </div>
                </div>

                {/* ==============================
            1. DỊCH JP → VI + PHÂN TÍCH NGỮ PHÁP
        ============================== */}
                <section className="bg-[#111827] p-6 rounded-2xl space-y-6 border border-gray-700">
                    <h2 className="flex items-center gap-3 text-2xl font-semibold">
                        <Languages size={24} className="text-gray-400" />
                        Dịch JP → VI + Phân tích ngữ pháp
                    </h2>
                    <p className="text-gray-400">
                        Ngữ cảnh rõ ràng, sắc thái tự nhiên. Dán câu hoặc tải audio, hệ thống sẽ làm nổi bật cấu trúc và giải thích từng điểm ngữ pháp.
                    </p>

                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Bên trái */}
                        <div className="bg-[#1f2937] p-4 rounded-xl space-y-3">
                            <h3 className="font-medium">Văn bản & Âm thanh</h3>
                            <p className="text-sm text-gray-400">
                                Highlight cấu trúc + cách dùng <br />
                                Tạo thẻ từ ngay từ câu <br />
                                Gợi ý biến thể câu
                            </p>
                            <div className="space-y-2">
                                {/* Điều hướng sang trang /translate */}
                                <Link href="/translate">
                                    <button className="w-full px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white">
                                        Dùng thử dịch nhanh
                                    </button>
                                </Link>
                                <button className="w-full px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600">
                                    Xem ví dụ
                                </button>
                            </div>
                        </div>

                        {/* Ví dụ câu */}
                        <div className="bg-[#1f2937] p-4 rounded-xl">
                            <h3 className="text-sm text-gray-400 mb-2">Ví dụ câu</h3>
                            <p className="text-white">
                                日本語を勉強しています。→ Mình đang học tiếng Nhật.
                            </p>
                        </div>

                        {/* Giải thích + Âm thanh */}
                        <div className="bg-[#1f2937] p-4 rounded-xl">
                            <h3 className="text-sm text-gray-400 mb-2">Giải thích</h3>
                            <p className="text-white">〜ています: thì hiện tại tiếp diễn</p>
                            <h3 className="text-sm text-gray-400 mt-4 mb-2">Âm thanh</h3>
                            <p className="text-white">Phát âm mẫu + tốc độ chậm</p>
                        </div>
                    </div>
                </section>

                {/* ==============================
            2. THẺ GHI NHỚ: TÀI LIỆU + TỪ VỰNG
        ============================== */}
                <section className="bg-[#111827] p-6 rounded-2xl grid md:grid-cols-2 gap-6 border border-gray-700">
                    {/* Bên trái */}
                    <div>
                        <h2 className="flex items-center gap-3 text-2xl font-semibold">
                            <StickyNote size={24} className="text-gray-400" />
                            Thẻ ghi nhớ: Tài liệu + Từ vựng
                        </h2>
                        <p className="text-gray-400 mt-2">
                            Bài học ngắn, ví dụ rõ ràng. Mỗi bài gồm giải thích, ví dụ có âm thanh và bài tập nhỏ.
                        </p>
                        <div className="mt-4 grid grid-cols-3 gap-3">
                            <div className="bg-[#1f2937] p-3 rounded-lg text-center">
                                <p className="text-sm">Ngữ pháp</p>
                                <p className="text-white">〜てもいいですか</p>
                            </div>
                            <div className="bg-[#1f2937] p-3 rounded-lg text-center">
                                <p className="text-sm">Từ vựng</p>
                                <p className="text-white">約束 (やくそく)</p>
                            </div>
                            <div className="bg-[#1f2937] p-3 rounded-lg text-center">
                                <p className="text-sm">Mẫu câu</p>
                                <p className="text-white">駅はどこですか。</p>
                            </div>
                        </div>
                    </div>

                    {/* Bên phải */}
                    <div className="space-y-3">
                        <h3 className="text-lg font-medium">Ôn tập cách quãng thông minh</h3>
                        <p className="text-gray-400 text-sm">
                            Thêm thủ công hoặc gói miễn phí, để AI tạo thẻ + ví dụ ở gói cao cấp.
                        </p>
                        <div className="space-y-2">
                            <button className="w-full px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600">
                                Lịch ôn tập SRS
                            </button>
                            <button className="w-full px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600">
                                Độ thành thạo từng thẻ
                            </button>
                            <button className="w-full px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white">
                                Tạo thẻ từ câu
                            </button>
                        </div>
                    </div>
                </section>

                {/* ==============================
            3. ROLE-PLAY & LUYỆN NÓI
        ============================== */}
                <section className="grid md:grid-cols-2 gap-6">
                    {/* Role-play */}
                    <div className="bg-[#111827] p-6 rounded-2xl border border-gray-700">
                        <h2 className="flex items-center gap-3 text-2xl font-semibold">
                            <MessageCircle size={24} className="text-gray-400" />
                            Role-play ngữ cảnh
                        </h2>
                        <p className="text-gray-400 mt-2">
                            Nhập vai tự nhiên với phản hồi AI. Chọn bối cảnh như quán ăn, ga tàu, cửa hàng...
                        </p>
                        <div className="mt-4 grid grid-cols-3 gap-3">
                            <div className="bg-[#1f2937] p-3 rounded-lg">
                                ご注文はお決まりですか。<br />— Bạn đã chọn món chưa?
                            </div>
                            <div className="bg-[#1f2937] p-3 rounded-lg">
                                新宿までいくらですか。<br />— Đến Shinjuku bao nhiêu?
                            </div>
                            <div className="bg-[#1f2937] p-3 rounded-lg">
                                これを試してもいいですか。<br />— Mình thử cái này được không?
                            </div>
                        </div>
                    </div>

                    {/* Luyện nói */}
                    <div className="bg-[#111827] p-6 rounded-2xl border border-gray-700">
                        <h2 className="flex items-center gap-3 text-2xl font-semibold">
                            <Mic size={24} className="text-gray-400" />
                            Luyện nói cơ bản
                        </h2>
                        <p className="text-gray-400 mt-2">
                            Ghi âm câu mẫu, nhận điểm phát âm, sửa lỗi và gợi ý chính khẩu hình.
                        </p>
                        <div className="mt-4 space-y-2">
                            <div className="bg-[#1f2937] p-3 rounded-lg">Biểu đồ sóng + tốc độ chậm</div>
                            <div className="bg-[#1f2937] p-3 rounded-lg">Điểm phát âm theo câu</div>
                            <div className="bg-[#1f2937] p-3 rounded-lg">Luyện lặp lại nhiều lần</div>
                        </div>
                        <button className="mt-4 w-full px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white">
                            Bắt đầu luyện nói
                        </button>
                    </div>
                </section>

                {/* ==============================
            4. LỘ TRÌNH CÁ NHÂN HÓA JLPT
        ============================== */}
                <section className="bg-[#111827] p-6 rounded-2xl border border-gray-700">
                    <h2 className="flex items-center gap-3 text-2xl font-semibold">
                        <Target size={24} className="text-gray-400" />
                        Lộ trình cá nhân hóa JLPT
                    </h2>
                    <p className="text-gray-400 mt-2">
                        Đặt cấp độ mục tiêu, hệ thống sẽ gợi ý bài học, từ vựng và lịch ôn.
                    </p>
                    <div className="mt-4 grid md:grid-cols-3 gap-4">
                        <div className="bg-[#1f2937] p-4 rounded-lg text-center">
                            <p className="text-gray-400">Tiến độ tổng</p>
                            <p className="text-white text-lg font-medium">Hoàn thành 64% mục tiêu N3</p>
                        </div>
                        <div className="bg-[#1f2937] p-4 rounded-lg text-center">
                            <p className="text-gray-400">Chuỗi ngày</p>
                            <p className="text-white text-lg font-medium">7 ngày liên tục</p>
                        </div>
                        <div className="bg-[#1f2937] p-4 rounded-lg text-center">
                            <p className="text-gray-400">Đề xuất hôm nay</p>
                            <p className="text-white text-lg font-medium">
                                2 bài đọc + 10 từ + 1 hội thoại
                            </p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
