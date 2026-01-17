import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Search, FileSearch, ArrowRight, Zap, Lock, Activity } from 'lucide-react';

const Home = () => {
    return (
        <div className="max-w-7xl mx-auto space-y-32 pb-20">
            {/* Hero Section */}
            <section className="text-center space-y-8 py-20 relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none" />

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-primary mb-4 backdrop-blur-md">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    Next-Gen Threat Detection Platform
                </div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
                    Secure Your Digital <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary animate-gradient-x bg-[length:200%_auto]">
                        Presence Instantly
                    </span>
                </h1>

                <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                    Advanced scanner for URLs and files. Detect phishing, malware, and digital threats in real-time with enterprise-grade security. Used by security professionals worldwide.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-6">
                    <Link to="/url-scan" className="cyber-button group">
                        <Search className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
                        Start URL Scan
                    </Link>
                    <Link to="/file-scan" className="cyber-button-secondary group">
                        <FileSearch className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                        Upload File
                    </Link>
                </div>
            </section>

            {/* Features Grid */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
                {[
                    {
                        icon: Zap,
                        title: "Real-Time Analysis",
                        desc: "Instant threat detection using advanced heuristics, machine learning, and signature matching algorithms.",
                        color: "text-primary"
                    },
                    {
                        icon: Lock,
                        title: "Secure Sandbox",
                        desc: "Files are processed in isolated secure sandboxed environments and strictly deleted immediately after scanning.",
                        color: "text-accent"
                    },
                    {
                        icon: Activity,
                        title: "Detailed Forensics",
                        desc: "Get comprehensive risk scores, behavior analysis, and detection summaries for every scan performed.",
                        color: "text-secondary"
                    }
                ].map((feature, idx) => (
                    <div key={idx} className="glass-card hover:-translate-y-2 transition-transform duration-300 group">
                        <div className={`w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center mb-6 ${feature.color} border border-white/5 group-hover:border-white/20 transition-colors`}>
                            <feature.icon className="w-7 h-7" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                        <p className="text-gray-400 leading-relaxed">
                            {feature.desc}
                        </p>
                    </div>
                ))}
            </section>

            {/* Stats Section */}
            <section className="glass rounded-2xl p-12 border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-32 bg-primary/5 rounded-full blur-[80px]" />

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
                    {[
                        { label: "Scans Performed", value: "10K+" },
                        { label: "Threats Blocked", value: "99.9%" },
                        { label: "Response Time", value: "< 2s" },
                        { label: "Active Users", value: "500+" },
                    ].map((stat, i) => (
                        <div key={i} className="text-center">
                            <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                            <div className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
