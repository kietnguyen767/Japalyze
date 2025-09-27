import React from 'react';

export default function Footer() {
    return (
        <footer className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-gray-400 text-sm border-t border-gray-800 bg-gray-950 font-inter">
            <div className="w-full">
                <div className="flex flex-col md:flex-row md:justify-between gap-8">
                    {/* Phần giới thiệu */}
                    <div>
                        <div className="font-extrabold text-white text-lg tracking-wider">JapaLyze</div>
                        <div className="mt-2 text-gray-500">Nền tảng học tiếng Nhật ứng dụng AI</div>
                    </div>

                    {/* Liên kết */}
                    <div className="flex gap-12 sm:gap-16">
                        {/* Sản phẩm */}
                        <div>
                            <div className="font-semibold text-white mb-2 uppercase tracking-wider">Sản phẩm</div>
                            <div className="space-y-1">
                                <a href="#" className="block hover:text-white transition duration-150">Tính năng</a>
                                <a href="#" className="block hover:text-white transition duration-150">Gói dịch vụ</a>
                            </div>
                        </div>
                        {/* Hỗ trợ */}
                        <div>
                            <div className="font-semibold text-white mb-2 uppercase tracking-wider">Hỗ trợ</div>
                            <div className="space-y-1">
                                <a href="#" className="block hover:text-white transition duration-150">Tài liệu</a>
                                <a href="#" className="block hover:text-white transition duration-150">Liên hệ</a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bản quyền */}
                <div className="mt-12 pt-6 border-t border-gray-800 text-center text-gray-500 text-xs">
                    © {new Date().getFullYear()} JapaLyze. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
