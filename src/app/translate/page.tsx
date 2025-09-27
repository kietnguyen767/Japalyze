// src/app/translate/page.tsx
"use client";

import { useState } from "react";
import { Copy, Save } from "lucide-react";

interface TranslationResult {
    original: string;
    translated: string;
    analysis: {
        sentence: string;
        words: { word: string; meaning: string }[];
        grammar: string;
    };
    checks: {
        natural: number;
        grammar: string;
        kanji: string;
        suggestion: string;
    };
}

export default function TranslatePage() {
    const [inputText, setInputText] = useState("");
    const [result, setResult] = useState<TranslationResult | null>(null);
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    // Hàm gọi API Flask
    const handleTranslate = async () => {
        if (!inputText.trim()) {
            setErrorMsg("Vui lòng nhập câu tiếng Nhật trước khi dịch.");
            return;
        }

        setErrorMsg("");
        setLoading(true);
        setResult(null);

        try {
            const response = await fetch("http://localhost:8000/api/translate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ sentence: inputText }),
            });

            const data = await response.json();

            if (data.success) {
                // Parse dữ liệu trả về từ backend
                setResult({
                    original: inputText,
                    translated: data.result.translated || "Không có bản dịch",
                    analysis: {
                        sentence: data.result.analysis?.sentence || "",
                        words: data.result.analysis?.words || [],
                        grammar: data.result.analysis?.grammar || "",
                    },
                    checks: {
                        natural: data.result.checks?.natural || 0,
                        grammar: data.result.checks?.grammar || "Không có thông tin",
                        kanji: data.result.checks?.kanji || "Không có thông tin",
                        suggestion: data.result.checks?.suggestion || "",
                    },
                });
            } else {
                setErrorMsg(data.error || "Dịch thất bại, vui lòng thử lại.");
            }
        } catch (error) {
            console.error("API error:", error);
            setErrorMsg("Không thể kết nối tới server dịch. Kiểm tra backend.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0B0E17] text-white px-6 py-10">
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Header */}
                <header>
                    <h1 className="text-3xl font-bold">Dịch JP → VI</h1>
                    <p className="text-gray-400 mt-2">
                        Nhập câu hoặc đoạn tiếng Nhật. Hệ thống sẽ dịch chi tiết và kiểm tra lỗi cho bạn.
                    </p>
                    <div className="flex gap-3 mt-4">
                        <button className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600">
                            Từ điển
                        </button>
                        <button className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600">
                            Phát âm
                        </button>
                        <button className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600">
                            Lịch sử
                        </button>
                    </div>
                </header>

                {/* Thông báo lỗi */}
                {errorMsg && (
                    <div className="p-3 bg-red-500 text-white rounded-lg text-sm">
                        {errorMsg}
                    </div>
                )}

                {/* Main Grid */}
                <div className="grid md:grid-cols-3 gap-6">
                    {/* Cột trái: Nhập + kết quả */}
                    <div className="md:col-span-2 space-y-4">
                        {/* Ô nhập */}
                        <div className="bg-[#101320] p-4 rounded-xl space-y-3">
                            <h2 className="font-semibold">Dịch chi tiết</h2>
                            <textarea
                                className="w-full p-3 rounded-lg bg-[#1B1E2A] text-white text-sm focus:outline-none"
                                placeholder="Nhập câu tiếng Nhật..."
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                rows={4}
                            />
                            <div className="flex justify-between">
                                <button
                                    onClick={() => setInputText("")}
                                    className="px-3 py-2 bg-gray-700 rounded-lg hover:bg-gray-600"
                                >
                                    Xóa
                                </button>
                                <button
                                    onClick={handleTranslate}
                                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white disabled:opacity-50"
                                    disabled={loading}
                                >
                                    {loading ? "Đang dịch..." : "Dịch"}
                                </button>
                            </div>
                        </div>

                        {/* Hiển thị kết quả dịch */}
                        {result && (
                            <div className="bg-[#101320] p-4 rounded-xl space-y-4">
                                <div>
                                    <h3 className="text-gray-400 text-sm">Kết quả</h3>
                                    <p className="text-lg font-medium mt-1">{result.translated}</p>
                                </div>

                                {/* Phân tích câu */}
                                {result.analysis.sentence && (
                                    <div className="bg-[#1B1E2A] p-3 rounded-lg">
                                        <h4 className="text-sm text-purple-400 mb-2">Phân tích câu</h4>
                                        <p className="text-sm">{result.analysis.sentence}</p>
                                    </div>
                                )}

                                {/* Từng từ */}
                                {result.analysis.words.length > 0 && (
                                    <div className="bg-[#1B1E2A] p-3 rounded-lg">
                                        <h4 className="text-sm text-purple-400 mb-2">Từng từ</h4>
                                        <ul className="space-y-1 text-sm">
                                            {result.analysis.words.map((w, idx) => (
                                                <li key={idx}>
                                                    <span className="font-medium">{w.word}</span>: {w.meaning}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {/* Ngữ pháp */}
                                {result.analysis.grammar && (
                                    <div className="bg-[#1B1E2A] p-3 rounded-lg">
                                        <h4 className="text-sm text-purple-400 mb-2">Ngữ pháp</h4>
                                        <p className="text-sm">{result.analysis.grammar}</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Cột phải: Kiểm tra lỗi */}
                    {result && (
                        <div className="space-y-4">
                            <div className="bg-[#101320] p-4 rounded-xl">
                                <h3 className="font-semibold mb-2">Kiểm tra lỗi</h3>
                                <p className="text-sm text-gray-400">
                                    Tự động phân tích từ câu gốc ở bên trái.
                                </p>
                            </div>

                            <div className="bg-[#101320] p-4 rounded-xl space-y-2">
                                <p className="text-sm">
                                    Độ tự nhiên:{" "}
                                    <span className="ml-2 text-green-400">{result.checks.natural}/10</span>
                                </p>
                                <p className="text-sm">
                                    Lỗi ngữ pháp:{" "}
                                    <span className="ml-2 text-gray-300">{result.checks.grammar}</span>
                                </p>
                                <p className="text-sm">
                                    Chính tả/Kanji:{" "}
                                    <span className="ml-2 text-gray-300">{result.checks.kanji}</span>
                                </p>
                            </div>

                            <div className="bg-[#101320] p-4 rounded-xl">
                                <h4 className="text-sm text-purple-400 mb-1">Đề xuất câu khác</h4>
                                <p className="text-sm text-gray-300">{result.checks.suggestion}</p>
                            </div>

                            <div className="flex gap-3">
                                <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm">
                                    <Copy size={14} /> Sao chép
                                </button>
                                <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white text-sm">
                                    <Save size={14} /> Lưu vào sổ tay
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
