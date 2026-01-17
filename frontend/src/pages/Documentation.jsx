import React from 'react';
import { Book, Shield, Code, Server, Database, Lock, Activity, Zap, FileText } from 'lucide-react';

const Documentation = () => {
    return (
        <div className="max-w-7xl mx-auto space-y-12 pb-20">
            <div className="text-center space-y-6 pt-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary mb-4">
                    <Book className="w-4 h-4" />
                    Official Documentation
                </div>
                <h1 className="text-5xl font-bold tracking-tight text-white mb-6">
                    CyberGuardX <span className="text-primary">Platform Docs</span>
                </h1>
                <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                    Complete technical documentation for the CyberGuardX threat detection platform.
                    Learn about our architecture, API endpoints, and detection engines.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Navigation (Simulated) */}
                <div className="hidden md:block space-y-4">
                    <div className="glass-card p-6 sticky top-24">
                        <h3 className="text-lg font-bold text-white mb-4">Table of Contents</h3>
                        <nav className="space-y-2">
                            {['Introduction', 'Architecture', 'API Reference', 'Detection Logic', 'Installation'].map((item, i) => (
                                <div key={i} className="flex items-center gap-2 text-gray-400 hover:text-primary cursor-pointer transition-colors p-2 rounded hover:bg-white/5">
                                    <ArrowRightIcon className="w-4 h-4" />
                                    {item}
                                </div>
                            ))}
                        </nav>
                    </div>
                </div>

                {/* Main Content */}
                <div className="md:col-span-2 space-y-10">

                    {/* Introduction */}
                    <div className="glass-card p-8 group">
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                            <Shield className="w-6 h-6 text-primary" />
                            1. Introduction
                        </h2>
                        <div className="space-y-4 text-gray-300 leading-relaxed">
                            <p>
                                <strong>CyberGuardX</strong> is an advanced, AI-powered cybersecurity platform designed to detect and analyze digital threats in real-time.
                                It combines traditional heuristic scanning with state-of-the-art Large Language Models (LLMs) to identify sophisticated phishing attacks,
                                malicious URLs, and compromised files.
                            </p>
                            <p>
                                The platform is built on a modern tech stack ensuring high performance, scalability, and security.
                            </p>
                        </div>
                    </div>

                    {/* Tech Stack */}
                    <div className="glass-card p-8">
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                            <Code className="w-6 h-6 text-secondary" />
                            2. Technical Architecture
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <StackCard
                                icon={Server}
                                title="Backend (FastAPI)"
                                desc="High-performance Python API handling asynchronous scanning requests and AI orchestration."
                            />
                            <StackCard
                                icon={LayoutIcon}
                                title="Frontend (React + Vite)"
                                desc="Responsive, cyberpunk-themed UI built with Tailwind CSS v4 and Framer Motion."
                            />
                            <StackCard
                                icon={BrainIcon}
                                title="AI Engine (OpenRouter)"
                                desc="Multi-model fallback system using Gemini 2.0, Llama 3, and Mistral 7B for threat analysis."
                            />
                            <StackCard
                                icon={Database}
                                title="Heuristic Engine"
                                desc="Local signature matching (EICAR) and entropy calculation for offline fallback consistency."
                            />
                        </div>
                    </div>

                    {/* API Reference */}
                    <div className="glass-card p-8">
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                            <Activity className="w-6 h-6 text-accent" />
                            3. API Reference
                        </h2>

                        <div className="space-y-6">
                            <ApiEndpoint
                                method="POST"
                                path="/api/scan-url"
                                desc="Analyzes a URL for phishing and malicious content."
                                payload='{ "url": "https://example.com" }'
                            />
                            <ApiEndpoint
                                method="POST"
                                path="/api/scan-file"
                                desc="Scans an uploaded file for malware signatures and structural anomalies."
                                payload="form-data: { file: <binary> }"
                            />
                        </div>
                    </div>

                    {/* Installation */}
                    <div className="glass-card p-8">
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                            <Zap className="w-6 h-6 text-yellow-500" />
                            4. Installation & Setup
                        </h2>
                        <div className="bg-black/50 p-4 rounded-lg font-mono text-sm text-gray-300 overflow-x-auto border border-white/10">
                            <p className="text-gray-500"># Clone the repository</p>
                            <p className="mb-2">git clone https://github.com/Vyshnav-0/CyberguardX.git</p>
                            <br />
                            <p className="text-gray-500"># Start Development Server (Windows)</p>
                            <p>.\start_dev.bat</p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

const StackCard = ({ icon: Icon, title, desc }) => (
    <div className="p-4 rounded-lg bg-white/5 border border-white/5 hover:border-primary/30 transition-colors">
        <Icon className="w-6 h-6 text-white mb-2" />
        <h4 className="font-bold text-white">{title}</h4>
        <p className="text-sm text-gray-400 mt-1">{desc}</p>
    </div>
);

const ApiEndpoint = ({ method, path, desc, payload }) => (
    <div className="border border-white/10 rounded-lg overflow-hidden">
        <div className="flex items-center gap-3 bg-white/5 p-3 border-b border-white/10">
            <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-bold">{method}</span>
            <span className="font-mono text-white text-sm">{path}</span>
        </div>
        <div className="p-4 space-y-3">
            <p className="text-gray-400 text-sm">{desc}</p>
            <div className="bg-black/40 p-3 rounded border border-white/5">
                <p className="text-xs text-gray-500 mb-1 uppercase font-bold">Payload</p>
                <code className="text-xs text-primary font-mono">{payload}</code>
            </div>
        </div>
    </div>
);

// Helper Icons
const LayoutIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><line x1="3" x2="21" y1="9" y2="9" /><line x1="9" x2="9" y1="21" y2="9" /></svg>
);
const BrainIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" /><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" /><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" /><path d="M17.599 6.5a3 3 0 0 0 .399-1.375" /><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" /><path d="M3.477 10.896a4 4 0 0 1 .585-.396" /><path d="M19.938 10.5a4 4 0 0 1 .585.396" /><path d="M6 18a4 4 0 0 1-1.97-3.284" /><path d="M17.97 14.716A4 4 0 0 1 16 18" /></svg>
);
const ArrowRightIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
);

export default Documentation;
