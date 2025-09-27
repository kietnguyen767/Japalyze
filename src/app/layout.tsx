import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "JapaLyze",
  description: "Học tiếng Nhật thông minh với AI",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="bg-[#0B0E17] text-white">
        {/* Navbar luôn xuất hiện */}
        <Navbar />

        {/* Nội dung từng trang */}
        <main className="pt-16"> {/* pt-16 để tránh đè lên navbar cố định */}
          {children}
        </main>
      </body>
    </html>
  );
}
