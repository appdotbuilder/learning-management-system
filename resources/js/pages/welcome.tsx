import React from 'react';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Welcome() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
            {/* Header */}
            <header className="px-6 lg:px-8 border-b bg-white/80 backdrop-blur-sm">
                <nav className="flex h-16 items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-lg">📚</span>
                        </div>
                        <span className="font-bold text-xl text-gray-900">EduPlatform</span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Link href="/login">
                            <Button variant="ghost">Login</Button>
                        </Link>
                        <Link href="/register">
                            <Button>Get Started</Button>
                        </Link>
                    </div>
                </nav>
            </header>

            {/* Hero Section */}
            <section className="px-6 lg:px-8 py-16">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">
                        🎓 Modern Learning Management System
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                        Empowering educators and students with comprehensive tools for online learning, 
                        course management, and academic excellence.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/register">
                            <Button size="lg" className="w-full sm:w-auto">
                                Start Learning Today 🚀
                            </Button>
                        </Link>
                        <Button size="lg" variant="outline" className="w-full sm:w-auto">
                            Watch Demo 📹
                        </Button>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="px-6 lg:px-8 py-16 bg-gray-50">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                        ✨ Everything You Need for Online Learning
                    </h2>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* For Students */}
                        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                            <CardHeader>
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                                    <span className="text-2xl">👨‍🎓</span>
                                </div>
                                <CardTitle className="text-xl">For Students</CardTitle>
                                <CardDescription>Access your learning materials anytime, anywhere</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-3">
                                    <li className="flex items-center space-x-3">
                                        <span className="text-green-500">✓</span>
                                        <span>View course materials & lessons</span>
                                    </li>
                                    <li className="flex items-center space-x-3">
                                        <span className="text-green-500">✓</span>
                                        <span>Submit assignments online</span>
                                    </li>
                                    <li className="flex items-center space-x-3">
                                        <span className="text-green-500">✓</span>
                                        <span>Take interactive quizzes</span>
                                    </li>
                                    <li className="flex items-center space-x-3">
                                        <span className="text-green-500">✓</span>
                                        <span>Track grades & progress</span>
                                    </li>
                                </ul>
                            </CardContent>
                        </Card>

                        {/* For Teachers */}
                        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                            <CardHeader>
                                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                                    <span className="text-2xl">👩‍🏫</span>
                                </div>
                                <CardTitle className="text-xl">For Teachers</CardTitle>
                                <CardDescription>Comprehensive tools for course management</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-3">
                                    <li className="flex items-center space-x-3">
                                        <span className="text-green-500">✓</span>
                                        <span>Create & manage courses</span>
                                    </li>
                                    <li className="flex items-center space-x-3">
                                        <span className="text-green-500">✓</span>
                                        <span>Upload learning materials</span>
                                    </li>
                                    <li className="flex items-center space-x-3">
                                        <span className="text-green-500">✓</span>
                                        <span>Create assignments & quizzes</span>
                                    </li>
                                    <li className="flex items-center space-x-3">
                                        <span className="text-green-500">✓</span>
                                        <span>Grade & provide feedback</span>
                                    </li>
                                </ul>
                            </CardContent>
                        </Card>

                        {/* Platform Features */}
                        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                            <CardHeader>
                                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                                    <span className="text-2xl">⚡</span>
                                </div>
                                <CardTitle className="text-xl">Platform Features</CardTitle>
                                <CardDescription>Built for modern education needs</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-3">
                                    <li className="flex items-center space-x-3">
                                        <span className="text-green-500">✓</span>
                                        <span>Real-time notifications</span>
                                    </li>
                                    <li className="flex items-center space-x-3">
                                        <span className="text-green-500">✓</span>
                                        <span>Mobile-responsive design</span>
                                    </li>
                                    <li className="flex items-center space-x-3">
                                        <span className="text-green-500">✓</span>
                                        <span>Secure file uploads</span>
                                    </li>
                                    <li className="flex items-center space-x-3">
                                        <span className="text-green-500">✓</span>
                                        <span>Progress tracking</span>
                                    </li>
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Screenshots/Demo Section */}
            <section className="px-6 lg:px-8 py-16">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                        📱 Beautiful & Intuitive Interface
                    </h2>
                    
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h3 className="text-2xl font-semibold mb-4">Student Dashboard</h3>
                            <p className="text-gray-600 mb-6">
                                Clean and organized interface showing enrolled courses, upcoming assignments, 
                                and recent grades at a glance.
                            </p>
                            <ul className="space-y-2">
                                <li className="flex items-center space-x-2">
                                    <span className="text-blue-500">📊</span>
                                    <span>Academic progress tracking</span>
                                </li>
                                <li className="flex items-center space-x-2">
                                    <span className="text-blue-500">📅</span>
                                    <span>Assignment due dates</span>
                                </li>
                                <li className="flex items-center space-x-2">
                                    <span className="text-blue-500">🎯</span>
                                    <span>Performance analytics</span>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-gray-100 rounded-lg p-8 min-h-[300px] flex items-center justify-center">
                            <div className="text-center text-gray-500">
                                <span className="text-6xl mb-4 block">📊</span>
                                <p className="text-lg">Student Dashboard Preview</p>
                                <p className="text-sm">(Available after login)</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 items-center mt-16">
                        <div className="bg-gray-100 rounded-lg p-8 min-h-[300px] flex items-center justify-center md:order-1">
                            <div className="text-center text-gray-500">
                                <span className="text-6xl mb-4 block">🎓</span>
                                <p className="text-lg">Teacher Dashboard Preview</p>
                                <p className="text-sm">(Available after login)</p>
                            </div>
                        </div>
                        <div className="md:order-2">
                            <h3 className="text-2xl font-semibold mb-4">Teacher Dashboard</h3>
                            <p className="text-gray-600 mb-6">
                                Powerful tools for educators to manage courses, create content, 
                                and track student progress efficiently.
                            </p>
                            <ul className="space-y-2">
                                <li className="flex items-center space-x-2">
                                    <span className="text-green-500">📚</span>
                                    <span>Course management suite</span>
                                </li>
                                <li className="flex items-center space-x-2">
                                    <span className="text-green-500">✏️</span>
                                    <span>Content creation tools</span>
                                </li>
                                <li className="flex items-center space-x-2">
                                    <span className="text-green-500">📈</span>
                                    <span>Student analytics</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="px-6 lg:px-8 py-16 bg-blue-600">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold text-white mb-6">
                        Ready to Transform Your Learning Experience? 🎯
                    </h2>
                    <p className="text-xl text-blue-100 mb-8">
                        Join thousands of students and educators already using our platform
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/register">
                            <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                                Create Account - It's Free! ✨
                            </Button>
                        </Link>
                        <Link href="/login">
                            <Button size="lg" variant="outline" className="w-full sm:w-auto text-white border-white hover:bg-white hover:text-blue-600">
                                Already have an account? Sign In
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="px-6 lg:px-8 py-8 bg-gray-900 text-white">
                <div className="max-w-6xl mx-auto text-center">
                    <div className="flex items-center justify-center space-x-2 mb-4">
                        <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
                            <span className="text-white text-sm">📚</span>
                        </div>
                        <span className="font-semibold">EduPlatform</span>
                    </div>
                    <p className="text-gray-400">
                        Empowering education through technology © 2024
                    </p>
                </div>
            </footer>
        </div>
    );
}