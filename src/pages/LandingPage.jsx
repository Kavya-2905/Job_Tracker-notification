
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Code, Video, BarChart3, ArrowRight } from 'lucide-react';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
            {/* Hero Section */}
            <header className="bg-white border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">P</span>
                        </div>
                        <span className="text-xl font-bold tracking-tight text-slate-900">PlacementPrep</span>
                    </div>
                    <nav>
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="text-sm font-medium text-slate-600 hover:text-primary transition-colors"
                        >
                            Login
                        </button>
                    </nav>
                </div>
            </header>

            <main className="flex-grow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
                    <div className="text-center max-w-3xl mx-auto">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
                            Ace Your <span className="text-primary">Placement</span>
                        </h1>
                        <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                            Practice coding problems, take mock interviews, and assess your readiness for your dream job with our comprehensive platform.
                        </p>
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="inline-flex items-center px-8 py-4 bg-primary hover:bg-primary/90 text-white text-lg font-semibold rounded-full transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                        >
                            Get Started
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </button>
                    </div>

                    {/* Features Grid */}
                    <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-primary/20 transition-all group">
                            <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
                                <Code className="w-7 h-7 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Practice Problems</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Solve real-world coding challenges categorized by difficulty and company.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-primary/20 transition-all group">
                            <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-100 transition-colors">
                                <Video className="w-7 h-7 text-purple-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Mock Interviews</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Simulate actual interview scenarios with AI-driven feedback and analysis.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-primary/20 transition-all group">
                            <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-100 transition-colors">
                                <BarChart3 className="w-7 h-7 text-green-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Track Progress</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Visualize your growth with detailed analytics and performance insights.
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="bg-slate-900 text-slate-400 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-slate-700 rounded flex items-center justify-center text-xs font-bold text-white">P</div>
                        <span className="font-semibold text-slate-100">PlacementPrep</span>
                    </div>
                    <p className="text-sm">
                        © {new Date().getFullYear()} PlacementPrep. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
