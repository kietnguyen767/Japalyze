# backend/translator.py
import os
import re
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate

API_KEY = os.getenv("GOOGLE_API_KEY", "AIzaSyAEoZG39Kg7atbvAkUiIFNp3g4tgk7mwpc")

# Khởi tạo LLM
llm = ChatGoogleGenerativeAI(model="gemini-2.5-flash", temperature=0, api_key=API_KEY)

# Prompt yêu cầu Gemini trả về dữ liệu chuẩn
prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            "Bạn là trợ lý dịch thuật tiếng Nhật sang tiếng Việt.\n"
            "Yêu cầu trả về JSON chuẩn với 3 phần:\n\n"
            '1. "translated": Bản dịch tự nhiên sang tiếng Việt\n'
            '2. "analysis": {{"sentence", "words": [], "grammar"}}\n'
            "   - Trong mỗi phần tử của words, thêm romaji của từ.\n"
            '3. "checks": {{"natural", "grammar", "kanji", "suggestion"}}\n\n'
            "Ví dụ:\n"
            "{{\n"  # Escape { → {{
            '  "translated": "Tôi ăn sushi.",\n'
            '  "analysis": {{\n'
            '    "sentence": "[Chủ ngữ] 私は [Hành động] 寿司を食べます",\n'
            '    "words": [\n'
            '      {{"word": "私", "romaji": "watashi", "meaning": "tôi"}},\n'
            '      {{"word": "寿司", "romaji": "sushi", "meaning": "sushi"}},\n'
            '      {{"word": "食べます", "romaji": "tabemasu", "meaning": "ăn"}}\n'
            "    ],\n"
            '    "grammar": "N を Vます → Thực hiện hành động V đối với N"\n'
            "  }},\n"
            '  "checks": {{\n'
            '    "natural": 9,\n'
            '    "grammar": "Không phát hiện lỗi",\n'
            '    "kanji": "Không có lỗi",\n'
            '    "suggestion": "Có thể dùng ご飯 thay cho 寿司"\n'
            "  }}\n"
            "}}",  # Escape } → }}
        ),
        ("human", "Câu cần dịch và phân tích: {input}"),
    ]
)


chain = prompt | llm


def translate_sentence(sentence: str):
    """Hàm gọi Gemini và parse kết quả JSON."""
    result = chain.invoke({"input": sentence})
    raw_output = result.content.strip()

    # 🔹 Nếu output không phải JSON chuẩn, tìm và cắt đoạn JSON
    match = re.search(r"\{[\s\S]*\}", raw_output)
    if match:
        import json

        try:
            return json.loads(match.group())
        except json.JSONDecodeError:
            return {"translated": "", "analysis": {}, "checks": {}}
    return {"translated": "", "analysis": {}, "checks": {}}
