import React, { useState, useRef } from 'react';
import { UploadCloud, File, AlertTriangle, CheckCircle, XCircle, Loader, Shield, FileText, Binary, ShieldAlert, Brain, Activity } from 'lucide-react';
import axios from 'axios';

const FileScanner = () => {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef(null);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
            setResult(null);
        }
    };

    const handleChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setResult(null);
        }
    };

    const handleScan = async () => {
        if (!file) return;

        setLoading(true);
        setError('');

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await axios.post('http://localhost:8000/api/scan-file', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setResult(response.data);
        } catch (err) {
            setError('Failed to scan file. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const getRiskColor = (level) => {
        if (level === 'Critical' || level === 'High') return 'text-red-500 border-red-500';
        if (level === 'Suspicious' || level === 'Moderate') return 'text-yellow-400 border-yellow-400';
        return 'text-green-500 border-green-500';
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold text-white tracking-tight">File Malware Scanner</h1>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Upload any file to perform deep-learning structural analysis and signature scanning.
                </p>
            </div>

            {!result && (
                <div
                    className={`glass-card p-12 text-center border-dashed border-2 transition-all duration-300 max-w-4xl mx-auto ${dragActive ? 'border-primary bg-primary/5' : 'border-white/20'}`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        className="hidden"
                        onChange={handleChange}
                    />

                    <div className="flex flex-col items-center gap-6">
                        <div className={`w-20 h-20 rounded-full bg-white/5 flex items-center justify-center ${dragActive ? 'scale-110' : ''} transition-transform duration-300`}>
                            {file ? <File className="w-10 h-10 text-primary" /> : <UploadCloud className="w-10 h-10 text-gray-400" />}
                        </div>

                        {file ? (
                            <div className="space-y-4">
                                <p className="text-xl font-semibold text-white">{file.name}</p>
                                <p className="text-sm text-gray-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>

                                <div className="flex gap-4 justify-center">
                                    <button
                                        onClick={() => { setFile(null); setResult(null); }}
                                        className="text-gray-400 hover:text-white transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleScan}
                                        className="cyber-button"
                                        disabled={loading}
                                    >
                                        {loading ? <Loader className="w-5 h-5 animate-spin" /> : 'START SCAN'}
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <p className="text-xl font-medium text-white">
                                    Drag & Drop your file here
                                </p>
                                <p className="text-sm text-gray-400">or</p>
                                <button
                                    onClick={() => fileInputRef.current.click()}
                                    className="cyber-button-secondary"
                                >
                                    Browse Files
                                </button>
                                <p className="text-xs text-gray-500 mt-4">
                                    Supported: PDF, EXE, JPG, ZIP (Max 20MB)
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-4 rounded-lg flex items-center gap-3 max-w-4xl mx-auto">
                    <AlertTriangle className="w-5 h-5" />
                    {error}
                </div>
            )}

            {result && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in-up">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="glass-card">
                            <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-white mb-2">Scan Analysis Report</h2>
                                    <p className="text-gray-400 flex items-center gap-2">
                                        <FileText className="w-4 h-4" /> {result.filename}
                                    </p>
                                </div>
                                <button onClick={() => { setFile(null); setResult(null); }} className="text-sm text-primary hover:underline">
                                    Scan Another
                                </button>
                            </div>

                            <div className="flex flex-col md:flex-row gap-8 items-center justify-center p-8 bg-black/20 rounded-xl mb-8">
                                <div className={`relative w-40 h-40 flex items-center justify-center rounded-full border-4 ${getRiskColor(result.threat_level)} bg-white/5`}>
                                    <div className="text-center">
                                        <div className={`text-2xl font-bold uppercase ${result.threat_level === 'Clean' ? 'text-green-500' : (result.threat_level === 'Critical' ? 'text-red-500' : 'text-yellow-400')}`}>
                                            {result.threat_level}
                                        </div>
                                        <div className="text-xs text-gray-400 mt-1">Status</div>
                                    </div>
                                </div>

                                <div className="flex-1 space-y-4 w-full">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-3 rounded bg-white/5">
                                            <span className="text-gray-400 text-xs uppercase block mb-1">SHA-256 Hash</span>
                                            <span className="font-mono text-xs sm:text-xs text-white truncate block" title={result.sha256}>{result.sha256}</span>
                                        </div>
                                        <div className="p-3 rounded bg-white/5">
                                            <span className="text-gray-400 text-xs uppercase block mb-1">MD5 Hash</span>
                                            <span className="font-mono text-xs sm:text-xs text-white truncate block">{result.md5}</span>
                                        </div>
                                    </div>

                                    <div className="flex justify-between p-3 rounded bg-white/5">
                                        <div className="flex items-center gap-2">
                                            <Shield className="w-4 h-4 text-primary" />
                                            <span className="text-gray-300">Detections</span>
                                        </div>
                                        <span className={`font-bold ${result.engines_detected > 0 ? 'text-red-400' : 'text-green-400'}`}>
                                            {result.engines_detected} / {result.total_engines}
                                        </span>
                                    </div>

                                    <div className="flex justify-between p-3 rounded bg-white/5">
                                        <div className="flex items-center gap-2">
                                            <Binary className="w-4 h-4 text-accent" />
                                            <span className="text-gray-300">Entropy</span>
                                        </div>
                                        <span className={`font-bold ${result.entropy > 7.0 ? 'text-yellow-400' : 'text-gray-400'}`}>
                                            {result.entropy} <span className="text-xs font-normal opacity-70">(Shannon)</span>
                                        </span>
                                    </div>

                                    {result.malware_family !== 'None' && (
                                        <div className="flex justify-between p-3 rounded bg-red-500/10 border border-red-500/20">
                                            <span className="text-red-300">Malware Family</span>
                                            <span className="text-red-400 font-bold">{result.malware_family}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* AI Analysis Section */}
                            {result.ai_analysis && (
                                <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-secondary/10 to-primary/10 border border-secondary/20 relative overflow-hidden">
                                    <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4 relative z-10">
                                        <Brain className="w-6 h-6 text-secondary animate-pulse" />
                                        DeepGuard File Analysis
                                        <span className="text-xs font-normal px-2 py-0.5 rounded bg-white/10 text-gray-300 ml-2">{result.ai_analysis.model_identifier}</span>
                                    </h3>

                                    <div className="space-y-4 relative z-10">
                                        <div className="flex items-center gap-4">
                                            <div className="flex-1 h-2 bg-black/40 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full ${result.ai_analysis.malware_probability > 50 ? 'bg-red-500' : 'bg-secondary'}`}
                                                    style={{ width: `${result.ai_analysis.malware_probability}%` }}
                                                ></div>
                                            </div>
                                            <span className="text-sm font-mono text-white">{result.ai_analysis.malware_probability}% Threat Probability</span>
                                        </div>

                                        <div className="flex gap-4">
                                            <div className="bg-black/20 rounded p-3 text-center flex-1">
                                                <div className="text-xs text-gray-400 uppercase">Classification</div>
                                                <div className="text-white font-bold">{result.ai_analysis.classification}</div>
                                            </div>
                                            <div className="bg-black/20 rounded p-3 text-center flex-1">
                                                <div className="text-xs text-gray-400 uppercase">Inference Time</div>
                                                <div className="text-white font-bold">{result.ai_analysis.inference_time_ms}ms</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="space-y-4 border-t border-white/10 pt-6 mt-6">
                                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                                    <Activity className="w-5 h-5 text-primary" />
                                    Analysis Details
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
                                        <span>File integrity verifies clean. No suspicious patterns or signatures detected.</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Engine List */}
                    <div className="glass-card max-h-[600px] overflow-y-auto custom-scrollbar">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2 sticky top-0 bg-[#121212] py-2 z-10">
                            <ShieldAlert className="w-5 h-5 text-primary" />
                            Multi-Engine Scan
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
            )}
        </div>
    );
};

export default FileScanner;
