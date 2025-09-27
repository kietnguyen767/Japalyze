# backend/app.py
from flask import Flask, request, jsonify
from flask_cors import CORS
from translator import translate_sentence

app = Flask(__name__)
CORS(app)  # Cho phép frontend gọi API từ domain khác


@app.route("/api/translate", methods=["POST"])
def translate():
    try:
        data = request.get_json()
        sentence = data.get("sentence", "").strip()

        if not sentence:
            return jsonify({"success": False, "error": "Thiếu câu cần dịch."}), 400

        # Gọi hàm dịch
        gemini_output = translate_sentence(sentence)

        # ✅ CHUYỂN từ output của Gemini sang JSON có cấu trúc
        return jsonify(
            {
                "success": True,
                "result": {
                    "translated": gemini_output.get("translated", ""),
                    "analysis": gemini_output.get("analysis", {}),
                    "checks": gemini_output.get("checks", {}),
                },
            }
        )

    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=True)
