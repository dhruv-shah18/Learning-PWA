import React from 'react';
import { Link } from 'react-router-dom';

const Register = () => {
    return (
        <div className="h-screen bg-[#0a0f1d] flex selection:bg-blue-500/30 overflow-hidden">
            {/* Left Side: Branding (Hidden on mobile) */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#0d1425] items-center justify-center p-8">
                {/* Background Decorative Elements */}
                <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-900/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>

                <div className="relative z-10 max-w-lg animate-in fade-in slide-in-from-left-8 duration-1000">
                    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-3 inline-block mb-6">
                        <img
                            src="/logo.png"
                            alt="Zeus Helper Logo"
                            className="w-16 h-16 object-contain rounded-2xl"
                        />
                    </div>
                    <h1 className="text-5xl font-black text-white leading-tight tracking-tighter mb-4 text-balance">
                        Build Your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Legacy.</span>
                    </h1>
                    <p className="text-lg text-gray-400 leading-relaxed max-w-md">
                        Join the elite. Plan your peak performance and track every single rep with Zeus Helper.
                    </p>

                    <div className="mt-8 grid grid-cols-2 gap-4 uppercase tracking-widest text-[10px] font-bold text-gray-500">
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                            Workout Planning
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                            Entry Management
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side: Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8 relative">
                <div className="w-full max-w-md animate-in fade-in zoom-in-95 duration-700 h-full flex flex-col justify-center">
                    {/* Mobile Logo */}
                    <div className="lg:hidden flex flex-col items-center mb-6">
                        <img src="/logo.png" alt="Zeus Helper" className="w-12 h-12 mb-3" />
                        <h2 className="text-2xl font-bold text-white text-center leading-tight">Join Zeus Helper</h2>
                        <p className="text-xs text-gray-400 mt-1 text-center">Start your peak performance journey.</p>
                    </div>

                    <div className="bg-white/5 lg:bg-transparent backdrop-blur-xl lg:backdrop-blur-none border border-white/10 lg:border-none rounded-3xl p-6 lg:p-0 shadow-2xl lg:shadow-none">
                        <div className="mb-6 lg:mb-8 text-center lg:text-left">
                            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-1">Create Account</h2>
                            <p className="text-sm text-gray-400">Step onto the path of Olympian strength.</p>
                        </div>

                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block text-xs font-medium text-gray-300 mb-1.5 ml-1">Full Name</label>
                                <input
                                    type="text"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
                                    placeholder="Hercules"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gray-300 mb-1.5 ml-1">Email Address</label>
                                <input
                                    type="email"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
                                    placeholder="athlete@olympus.fitness"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gray-300 mb-1.5 ml-1">Password</label>
                                <input
                                    type="password"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
                                    placeholder="••••••••"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gray-300 mb-1.5 ml-1">Confirm Password</label>
                                <input
                                    type="password"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
                                    placeholder="••••••••"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all duration-200 mt-2 text-sm uppercase tracking-wide"
                            >
                                Join the Temple
                            </button>
                        </form>

                        <div className="mt-6 pt-6 border-t border-white/5 flex flex-col items-center">
                            <p className="text-gray-400 text-xs text-center">Already an athlete?</p>
                            <Link to="/login" className="mt-1.5 text-white font-semibold text-sm hover:text-blue-400 transition-colors">
                                Sign In instead
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
