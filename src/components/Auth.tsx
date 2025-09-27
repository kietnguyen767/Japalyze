"use client";

export default function Auth() {
    return (
        <section id="auth" className="py-16 bg-bgStart text-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold mb-12 text-center">Xác thực</h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Đăng ký */}
                    <div className="p-6 bg-[#111827] border border-gray-700 rounded-xl">
                        <h3 className="text-lg font-semibold mb-4">Tạo tài khoản</h3>
                        <form className="space-y-4">
                            <input
                                type="email"
                                placeholder="Email"
                                className="w-full px-4 py-2 bg-[#1f2937] rounded-lg focus:outline-none"
                            />
                            <input
                                type="password"
                                placeholder="Mật khẩu"
                                className="w-full px-4 py-2 bg-[#1f2937] rounded-lg focus:outline-none"
                            />
                            <button className="w-full py-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:opacity-90">
                                Đăng ký
                            </button>
                        </form>
                        <div className="flex items-center gap-4 mt-6">
                            <button className="flex-1 py-2 rounded-lg border border-gray-600 hover:bg-gray-700">
                                Google
                            </button>
                            <button className="flex-1 py-2 rounded-lg border border-gray-600 hover:bg-gray-700">
                                Facebook
                            </button>
                        </div>
                    </div>

                    {/* Đăng nhập */}
                    <div className="p-6 bg-[#111827] border border-gray-700 rounded-xl">
                        <h3 className="text-lg font-semibold mb-4">Đăng nhập</h3>
                        <form className="space-y-4">
                            <input
                                type="email"
                                placeholder="Email"
                                className="w-full px-4 py-2 bg-[#1f2937] rounded-lg focus:outline-none"
                            />
                            <input
                                type="password"
                                placeholder="Mật khẩu"
                                className="w-full px-4 py-2 bg-[#1f2937] rounded-lg focus:outline-none"
                            />
                            <button className="w-full py-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:opacity-90">
                                Đăng nhập
                            </button>
                        </form>
                        <div className="flex items-center gap-4 mt-6">
                            <button className="flex-1 py-2 rounded-lg border border-gray-600 hover:bg-gray-700">
                                Google
                            </button>
                            <button className="flex-1 py-2 rounded-lg border border-gray-600 hover:bg-gray-700">
                                Facebook
                            </button>
                        </div>
                    </div>
                </div>

                <p className="text-gray-400 text-center mt-6">
                    Email + mật khẩu, Google, Facebook
                </p>
            </div>
        </section>
    );
}
