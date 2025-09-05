"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";

export default function LoginPage() {
    const router = useRouter();
    const [user, setUser] = React.useState({
        email: "",
        password: "",
    });

    const [buttonDisabled, setButtonDisabled] = React.useState(false);
    const [loading, setLoading] = React.useState(false);
    const [rememberMe, setRememberMe] = React.useState(false);

    const login = async () => {
        try {
            setLoading(true);
            const response = await axios.post("/api/users/login", user);
            console.log("Login success", response.data);
            toast.success("Login success");
            router.push("/profile");
        } catch (error: any) {
            console.log("Login failed", error.message);
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = () => {
        // Add your Google authentication logic here
        console.log("Google login clicked");
        toast.success("Google login feature coming soon!");
    };

    useEffect(() => {
        if (user.email.length > 0 && user.password.length > 0) {
            setButtonDisabled(false);
        } else {
            setButtonDisabled(true);
        }
    }, [user]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex">
            {/* Left Side - Login Form */}
            <div className="flex-1 flex items-center justify-center p-8">
                <div className="w-full max-w-md space-y-8">
                    {/* Logo and Header */}
                    <div className="text-center">
                        <h1 className="text-4xl font-bold text-gray-800 mb-2">StyleAl</h1>
                        <p className="text-gray-600 text-lg">
                            Join your AI Stylist and never stress about outfits again.
                        </p>
                    </div>

                    {/* Login/Sign Up Tabs */}
                    <div className="flex border-b border-gray-200">
                        <div className="flex-1 py-2 px-4 text-center font-medium text-purple-600 border-b-2 border-purple-600">
                            Login
                        </div>
                        <Link 
                            href="/signup"
                            className="flex-1 py-2 px-4 text-center font-medium text-gray-500 hover:text-gray-700 transition-colors"
                        >
                            Sign Up
                        </Link>
                    </div>

                    {/* Login Form */}
                    <div className="space-y-6">
                        <div>
                            <input
                                type="email"
                                id="email"
                                placeholder="Email / Username"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                                value={user.email}
                                onChange={(e) => setUser({ ...user, email: e.target.value })}
                                disabled={loading}
                            />
                        </div>

                        <div>
                            <input
                                type="password"
                                id="password"
                                placeholder="Password"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                                value={user.password}
                                onChange={(e) => setUser({ ...user, password: e.target.value })}
                                disabled={loading}
                            />
                        </div>

                        <div className="flex items-center justify-between">
                            <label className="flex items-center">
                                <input
                                    type="checkbox"
                                    className="mr-2 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    disabled={loading}
                                />
                                <span className="text-gray-600 text-sm">Remember me</span>
                            </label>
                        </div>

                        <button
                            onClick={login}
                            disabled={buttonDisabled || loading}
                            className={`w-full py-3 px-4 rounded-lg font-medium transition-all focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${
                                buttonDisabled || loading
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    : 'bg-purple-600 text-white hover:bg-purple-700'
                            }`}
                        >
                            {loading ? (
                                <div className="flex items-center justify-center">
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                    Logging in...
                                </div>
                            ) : (
                                'Login'
                            )}
                        </button>

                        <div className="text-center">
                            <p className="text-gray-500 mb-4">or continue with</p>
                            <button
                                type="button"
                                onClick={handleGoogleLogin}
                                disabled={loading}
                                className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <FcGoogle className="text-xl" />
                                <span className="font-medium text-gray-700">Continue with Google</span>
                            </button>
                        </div>

                        <div className="text-center space-y-2">
                            <a href="#" className="text-purple-600 hover:text-purple-700 text-sm">
                                Forgot Password?
                            </a>
                            <p className="text-gray-600 text-sm">
                                Don't have an account?{' '}
                                <Link
                                    href="/signup"
                                    className="text-purple-600 hover:text-purple-700 font-medium"
                                >
                                    Sign up
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Promotional Content */}
            <div className="hidden lg:flex flex-1 bg-gradient-to-br from-purple-600 to-pink-600 text-white p-8 items-center justify-center">
                <div className="max-w-md text-center space-y-8">
                    <h2 className="text-3xl font-bold">Your Personal Style Journey</h2>
                    
                    <p className="text-lg leading-relaxed opacity-90">
                        Our AI analyzes thousands of fashion combinations to create
                        personalized outfit recommendations that match your unique style
                        preferences.
                    </p>

                    <blockquote className="text-xl italic font-light">
                        <p className="mb-4">
                            "Fashion is the armor to survive the reality of everyday life."
                        </p>
                        <footer className="text-sm opacity-80">— Bill Cunningham</footer>
                    </blockquote>

                    {/* Decorative Elements */}
                    <div className="flex justify-center space-x-4 mt-8">
                        <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                            <div className="w-6 h-6 bg-white bg-opacity-40 rounded-full"></div>
                        </div>
                        <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                            <div className="w-6 h-6 bg-white bg-opacity-40 rounded-full"></div>
                        </div>
                        <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                            <div className="w-6 h-6 bg-white bg-opacity-40 rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}