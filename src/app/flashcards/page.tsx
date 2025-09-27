// src/app/flashcards/page.tsx
"use client";

import { useState } from "react";
import { PlusCircle, Edit, Trash2, ArrowLeft, BookOpen } from "lucide-react";
import Link from "next/link";

interface Flashcard {
    id: number;
    front: string;
    back: string;
    note?: string;
}

export default function FlashcardsPage() {
    const [cards, setCards] = useState<Flashcard[]>([
        {
            id: 1,
            front: "日本語 (にほんご)",
            back: "Tiếng Nhật",
            note: "Danh từ",
        },
        {
            id: 2,
            front: "勉強する (べんきょうする)",
            back: "Học, việc học",
            note: "Động từ suru",
        },
        {
            id: 3,
            front: "駅はどこですか。",
            back: "Nhà ga ở đâu?",
            note: "Mẫu câu hỏi địa điểm",
        },
    ]);

    const [showForm, setShowForm] = useState(false);
    const [newFront, setNewFront] = useState("");
    const [newBack, setNewBack] = useState("");
    const [newNote, setNewNote] = useState("");

    const addCard = () => {
        if (!newFront.trim() || !newBack.trim()) return;
        const newCard: Flashcard = {
            id: Date.now(),
            front: newFront,
            back: newBack,
            note: newNote,
        };
        setCards([newCard, ...cards]);
        setNewFront("");
        setNewBack("");
        setNewNote("");
        setShowForm(false);
    };

    const deleteCard = (id: number) => {
        setCards(cards.filter((card) => card.id !== id));
    };

    return (
        <div className="min-h-screen bg-[#0B0E17] text-white px-6 py-10">
            <div className="max-w-6xl mx-auto space-y-8">
                {/* HEADER */}
                <header className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold">Thẻ ghi nhớ</h1>
                        <p className="text-gray-400 mt-2">
                            Tạo và học thẻ từ vựng, mẫu câu, ngữ pháp theo cách thông minh.
                        </p>
                    </div>
                    <Link
                        href="/features"
                        className="flex items-center gap-2 px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm"
                    >
                        <ArrowLeft size={16} /> Quay lại Tính năng
                    </Link>
                </header>

                {/* NÚT THÊM THẺ */}
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <BookOpen size={20} /> Danh sách thẻ ({cards.length})
                    </h2>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white"
                    >
                        <PlusCircle size={18} /> Thêm thẻ
                    </button>
                </div>

                {/* FORM THÊM THẺ */}
                {showForm && (
                    <div className="bg-[#101320] p-4 rounded-lg space-y-3">
                        <input
                            type="text"
                            placeholder="Mặt trước (tiếng Nhật)"
                            value={newFront}
                            onChange={(e) => setNewFront(e.target.value)}
                            className="w-full p-2 rounded-lg bg-[#1B1E2A] text-sm"
                        />
                        <input
                            type="text"
                            placeholder="Mặt sau (nghĩa tiếng Việt)"
                            value={newBack}
                            onChange={(e) => setNewBack(e.target.value)}
                            className="w-full p-2 rounded-lg bg-[#1B1E2A] text-sm"
                        />
                        <input
                            type="text"
                            placeholder="Ghi chú (nếu có)"
                            value={newNote}
                            onChange={(e) => setNewNote(e.target.value)}
                            className="w-full p-2 rounded-lg bg-[#1B1E2A] text-sm"
                        />
                        <div className="flex justify-end gap-2">
                            <button
                                onClick={() => setShowForm(false)}
                                className="px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm"
                            >
                                Hủy
                            </button>
                            <button
                                onClick={addCard}
                                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white text-sm"
                            >
                                Lưu thẻ
                            </button>
                        </div>
                    </div>
                )}

                {/* DANH SÁCH THẺ */}
                <div className="grid md:grid-cols-3 gap-4">
                    {cards.length === 0 ? (
                        <p className="text-gray-400">Chưa có thẻ nào, hãy thêm thẻ mới!</p>
                    ) : (
                        cards.map((card) => (
                            <div
                                key={card.id}
                                className="bg-[#101320] p-4 rounded-xl flex flex-col justify-between"
                            >
                                <div>
                                    <p className="text-lg font-medium text-purple-400">
                                        {card.front}
                                    </p>
                                    <p className="mt-2 text-gray-200">{card.back}</p>
                                    {card.note && (
                                        <p className="mt-1 text-gray-400 text-sm">{card.note}</p>
                                    )}
                                </div>

                                <div className="flex justify-end gap-2 mt-4">
                                    <button className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg">
                                        <Edit size={16} />
                                    </button>
                                    <button
                                        onClick={() => deleteCard(card.id)}
                                        className="p-2 bg-red-600 hover:bg-red-700 rounded-lg"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
