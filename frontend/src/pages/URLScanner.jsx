import React, { useState } from 'react';
import { Search, AlertTriangle, CheckCircle, XCircle, Loader, ShieldAlert, Activity, Globe, Server, Shield, Brain } from 'lucide-react';
import axios from 'axios';

const URLScanner = () => {
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    const handleScan = async (e) => {
        e.preventDefault();
        if (!url) return;

        setLoading(true);
        setError('');
        setResult(null);

        try {
            const response = await axios.post('http://localhost:8000/api/scan-url', { url });
            setResult(response.data);
        } catch (err) {
            setError('Failed to scan URL. Please ensure the backend is running on port 8000.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const getStatusInfo = (status) => {
        if (status === 'Safe') return { color: 'text-green-400', icon: CheckCircle, borderColor: 'border-green-500/50' };
        if (status === 'Suspicious') return { color: 'text-yellow-400', icon: ShieldAlert, borderColor: 'border-yellow-500/50' };
        return { color: 'text-red-500', icon: XCircle, borderColor: 'border-red-500/50' };
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold text-white tracking-tight">URL Threat Scanner</h1>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Input any URL to perform a deep-scan using our Neural-Engine heuristic analysis.
                </p>
            </div>

            <div className="glass-card p-8 border-primary/20 shadow-[0_0_50px_rgba(0,0,0,0.5)] max-w-4xl mx-auto">
                <form onSubmit={handleScan} className="flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-grow group">
                        <div className="absolute inset-0 bg-primary/20 blur opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
                        <input
                            type="url"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder="https://example.com"
                            className="input-field pl-12 relative z-10 bg-black/80"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="cyber-button min-w-[140px] h-[50px] relative overflow-hidden"
                    >
                        {loading ? (
                            <>
                                <span className="absolute inset-0 bg-primary/10 animate-scan" style={{ animationDuration: '1s' }}></span>
                                <Loader className="w-5 h-5 animate-spin relative z-10" />
                                <span className="relative z-10">Neural Scan...</span>
                            </>
                        ) : (
                            'SCAN URL'
                        )}
                    </button>
                </form>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-4 rounded-lg flex items-center gap-3 animate-pulse max-w-4xl mx-auto">
                    <AlertTriangle className="w-5 h-5" />
                    {error}
                </div>
            )}

            {result && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in-up">
                    {/* Left Column: Summary & Stats */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className={`glass-card border-t-4 ${getStatusInfo(result.status).borderColor}`}>
                            <div className="flex flex-col sm:flex-row text-center sm:text-left items-center justify-between border-b border-white/10 pb-6 gap-4">
                                <div>
                                    <h2 className="text-2xl font-bold text-white">Scan Analysis Report</h2>
                                    <div className="text-sm text-gray-400 mt-1 truncate max-w-md">{result.target}</div>
                                </div>
                                <div className={`flex items-center gap-2 px-6 py-2 rounded-full bg-white/5 border border-white/5 ${getStatusInfo(result.status).color}`}>
                                    {React.createElement(getStatusInfo(result.status).icon, { className: "w-6 h-6" })}
                                    <span className="font-bold uppercase tracking-wider text-lg">{result.status}</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
                                <div className="p-6 rounded-xl bg-black/40 border border-white/5 text-center relative overflow-hidden group">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
                                    <div className="text-gray-400 text-sm mb-2 uppercase tracking-wider font-semibold">Risk Score</div>
                                    <div className={`text-5xl font-bold ${result.risk_score > 50 ? 'text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'text-primary drop-shadow-[0_0_10px_rgba(14,165,233,0.5)]'}`}>
                                        {result.risk_score}
                                    </div>
                                    <div className="text-xs text-gray-500 mt-2">out of 100</div>
                                </div>

                                <div className="p-6 rounded-xl bg-black/40 border border-white/5 text-center group">
                                    <div className="text-gray-400 text-sm mb-2 uppercase tracking-wider font-semibold">Detections</div>
                                    <div className="text-5xl font-bold text-white group-hover:text-red-500 transition-colors">
                                        {result.engines_detected}
                                        <span className="text-lg text-gray-500 font-normal">/{result.engines_count}</span>
                                    </div>
                                    <div className="text-xs text-gray-500 mt-2">Engines Flagged</div>
                                </div>

                                <div className="p-6 rounded-xl bg-black/40 border border-white/5 text-center group">
                                    <div className="text-gray-400 text-sm mb-2 uppercase tracking-wider font-semibold">Scan Time</div>
                                    <div className="text-5xl font-bold text-white group-hover:text-secondary transition-colors">
                                        {(Date.now() / 1000 - result.scanned_at).toFixed(2)}s
                                    </div>
                                    <div className="text-xs text-gray-500 mt-2">Latency</div>
                                </div>
                            </div>

                            {/* AI Analysis Section */}
                            {result.ai_analysis && (
                                <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-12 bg-primary/10 blur-[50px] rounded-full"></div>
                                    <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4 relative z-10">
                                        <Brain className="w-6 h-6 text-primary animate-pulse" />
                                        Neural Engine Analysis
                                        <span className="text-xs font-normal px-2 py-0.5 rounded bg-white/10 text-gray-300 ml-2">{result.ai_analysis.model_version}</span>
                                    </h3>

                                    <div className="space-y-4 relative z-10">
                                        <div className="flex items-center gap-4">
                                            <div className="flex-1 h-2 bg-black/40 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full ${result.ai_analysis.confidence_score > 50 ? 'bg-red-500' : 'bg-green-500'}`}
                                                    style={{ width: `${result.ai_analysis.confidence_score}%` }}
                                                ></div>
                                            </div>
                                            <span className="text-sm font-mono text-white">{result.ai_analysis.confidence_score}% Malicious Probability</span>
                                        </div>

                                        <div className="space-y-2">
                                            <p className="text-sm text-gray-400 uppercase tracking-widest font-semibold">Reasoning</p>
                                            <ul className="space-y-1">
                                                {result.ai_analysis.reasoning.map((reason, i) => (
                                                    <li key={i} className="flex items-center gap-2 text-gray-200 text-sm">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                                                        {reason}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="space-y-4 pt-8">
                                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                                    <Activity className="w-5 h-5 text-primary" />
                                    Detailed Forensics
                                </h3>
                                {result.details && result.details.length > 0 ? (
                                    <div className="grid gap-3">
                                        {result.details.map((detail, idx) => (
                                            <div key={idx} className="flex items-start gap-3 text-gray-300 p-4 rounded-lg bg-white/5 border-l-2 border-primary/50 hover:bg-white/10 transition-colors">
                                                <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                                                <span>{detail}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-green-400 flex items-center gap-2 p-4 bg-green-500/5 rounded-lg border border-green-500/10">
                                        <CheckCircle className="w-5 h-5" />
                                        No specific threats identified by heuristic analysis.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Engine Results & Info */}
                    <div className="space-y-6">
                        {/* DNS/Server Info Card */}
                        {result.dns_info && (
                            <div className="glass-card">
                                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                                    <Globe className="w-5 h-5 text-primary" />
                                    Network Intelligence
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                                        <span className="text-gray-400 text-sm">A Record (IP)</span>
                                        <span className="text-white font-mono text-sm">{result.dns_info.a_record}</span>
                                    </div>
                                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                                        <span className="text-gray-400 text-sm">MX Record</span>
                                        <span className="text-white font-mono text-sm truncate max-w-[150px]">{result.dns_info.mx_record}</span>
                                    </div>
                                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                                        <span className="text-gray-400 text-sm">Server Loc.</span>
                                        <span className="text-primary font-bold">{result.dns_info.country}</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Engine List */}
                        <div className="glass-card max-h-[500px] overflow-y-auto custom-scrollbar">
                            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2 sticky top-0 bg-[#121212] py-2 z-10">
                                <Shield className="w-5 h-5 text-primary" />
                                Engine Analysis
                            </h3>
                            <div className="space-y-2">
                                {result.engine_results && result.engine_results.map((engine, idx) => (
                                    <div key={idx} className="flex justify-between items-center p-3 rounded-lg hover:bg-white/5 transition-colors border border-white/5">
                                        <span className="text-gray-300 text-sm">{engine.engine}</span>
                                        {engine.detected ? (
                                            <span className="flex items-center gap-1 text-red-400 text-xs font-bold uppercase">
                                                <XCircle className="w-3 h-3" /> Malicious
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-1 text-green-400 text-xs font-bold uppercase">
                                                <CheckCircle className="w-3 h-3" /> Clean
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default URLScanner;
