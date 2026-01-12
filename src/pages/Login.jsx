import React from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
    return (
        <div className="min-h-screen bg-[#0a0f1d] flex selection:bg-blue-500/30">
            {/* Left Side: Branding (Hidden on mobile) */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#0d1425] items-center justify-center p-12">
                {/* Background Decorative Elements */}
                <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-900/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>

                <div className="relative z-10 max-w-lg animate-in fade-in slide-in-from-left-8 duration-1000">
                    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-4 inline-block mb-8">
                        <img
                            src="/logo.png"
                            alt="Zeus Helper Logo"
                            className="w-20 h-20 object-contain rounded-2xl"
                        />
                    </div>
                    <h1 className="text-6xl font-black text-white leading-tight tracking-tighter mb-6">
                        Train Like a <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">God.</span>
                    </h1>
                    <p className="text-xl text-gray-400 leading-relaxed max-w-md">
                        Zeus Helper: The ultimate gym companion to crush your goals with divine workout management.
                    </p>

                    <div className="mt-12 flex items-center gap-6">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0d1425] bg-gray-800 overflow-hidden">
                                    <div className="w-full h-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20"></div>
                                </div>
                            ))}
                        </div>
                        <p className="text-sm text-gray-500">Joined by 10,000+ athletes</p>
                    </div>
                </div>
            </div>

            {/* Right Side: Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative">
                {/* Mobile-only background elements */}
                <div className="lg:hidden absolute inset-0 overflow-hidden -z-10">
                    <div className="absolute top-[-10%] left-[-10%] w-[80%] h-[80%] bg-blue-600/10 rounded-full blur-[100px]"></div>
                </div>

                <div className="w-full max-w-md animate-in fade-in zoom-in-95 duration-700">
                    {/* Mobile Logo (Visible only on small screens) */}
                    <div className="lg:hidden flex flex-col items-center mb-10">
                        <img src="/logo.png" alt="Zeus Helper" className="w-16 h-16 mb-4" />
                        <h2 className="text-3xl font-bold text-white">Zeus Helper</h2>
                        <p className="text-gray-400 mt-2">Crush your goals.</p>
                    </div>

                    <div className="bg-white/5 lg:bg-transparent backdrop-blur-xl lg:backdrop-blur-none border border-white/10 lg:border-none rounded-3xl p-8 lg:p-0 shadow-2xl lg:shadow-none">
                        <div className="mb-10">
                            <h2 className="text-3xl font-bold text-white mb-2">Sign In</h2>
                            <p className="text-gray-400">Welcome back, athlete. Let's hit the iron.</p>
                        </div>

                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
                                    placeholder="olympus.athlete@gmail.com"
                                />
                            </div>

                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label className="block text-sm font-medium text-gray-300">Password</label>
                                    <a href="#" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">Forgot?</a>
                                </div>
                                <input
                                    type="password"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
                                    placeholder="••••••••"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all duration-200 mt-2"
                            >
                                Start Session
                            </button>
                        </form>

                        <div className="mt-10 pt-8 border-t border-white/5 flex flex-col items-center">
                            <p className="text-gray-400 text-sm">New to the temple?</p>
                            <Link to="/register" className="mt-2 text-white font-semibold hover:text-blue-400 transition-colors">
                                Create Your Account
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
