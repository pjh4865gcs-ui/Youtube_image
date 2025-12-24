import React, { useState } from 'react';

const ScriptAutomationLanding: React.FC = () => {
    const [step, setStep] = useState(1);
    const [inputValue, setInputValue] = useState('');

    return (
        <div className="min-h-screen bg-charcoal text-white font-sans overflow-hidden relative flex flex-col items-center justify-center">
            {/* Abstract Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-red opacity-5 blur-[100px] rounded-full animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500 opacity-5 blur-[100px] rounded-full animate-pulse decoration-clone"></div>

                {/* Data Lines Animation (CSS simulation) */}
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
                    backgroundImage: 'linear-gradient(0deg, transparent 24%, #FF3B3B 25%, #FF3B3B 26%, transparent 27%, transparent 74%, #FF3B3B 75%, #FF3B3B 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, #FF3B3B 25%, #FF3B3B 26%, transparent 27%, transparent 74%, #FF3B3B 75%, #FF3B3B 76%, transparent 77%, transparent)',
                    backgroundSize: '60px 60px'
                }}></div>
            </div>

            {/* Main Content Container */}
            <div className="z-10 w-full max-w-4xl px-4 flex flex-col items-center">

                {/* Step Indicator */}
                <div className="w-full mb-12 flex justify-between items-center max-w-md">
                    {[1, 2, 3].map((s) => (
                        <div key={s} className="flex flex-col items-center relative">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${step >= s ? 'border-neon-red bg-neon-red/20 shadow-neon' : 'border-gray-600 bg-gray-800'
                                }`}>
                                <span className={`${step >= s ? 'text-neon-red font-bold' : 'text-gray-400'}`}>{s}</span>
                            </div>
                            <span className={`mt-2 text-xs uppercase tracking-wider ${step >= s ? 'text-neon-red' : 'text-gray-500'}`}>
                                {s === 1 ? 'Input' : s === 2 ? 'Processing' : 'Result'}
                            </span>
                            {s < 3 && (
                                <div className={`absolute top-5 left-10 w-full h-0.5 -z-10 ${step > s ? 'bg-neon-red shadow-neon' : 'bg-gray-700'
                                    }`} style={{ width: 'calc(100% + 4rem)' }}></div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Wizard Card */}
                <div className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-10 shadow-2xl relative overflow-hidden group">

                    {/* Header */}
                    <div className="text-center mb-10">
                        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
                            YouTube Script <span className="text-neon-red">Automation</span>
                        </h1>
                        <p className="text-gray-400 text-lg">
                            Enter your topic or URL to instantly generate a professional script.
                        </p>
                    </div>

                    {/* Input Section - Step 1 */}
                    {step === 1 && (
                        <div className="w-full animate-fade-in-up">
                            <div className="relative w-full max-w-2xl mx-auto">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    placeholder="e.g., 'History of AI' or YouTube URL..."
                                    className="w-full bg-black/40 border-2 border-neon-red text-white text-xl p-5 rounded-lg focus:outline-none focus:shadow-neon transition-all duration-300 placeholder-gray-600"
                                />
                                <button
                                    onClick={() => inputValue && setStep(2)}
                                    className="absolute right-3 top-3 bottom-3 px-6 bg-neon-red hover:bg-red-600 text-white font-bold rounded flex items-center transition-colors"
                                >
                                    Generate
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                    </svg>
                                </button>
                            </div>

                            {/* Suggestions */}
                            <div className="mt-8 flex justify-center space-x-4">
                                {['Tech Trends 2025', 'Healthy Morning Routine', 'SpaceX Starship'].map((suggestion) => (
                                    <button
                                        key={suggestion}
                                        onClick={() => setInputValue(suggestion)}
                                        className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-sm text-gray-300 transition-all hover:border-neon-red/50"
                                    >
                                        {suggestion}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Processing Section - Step 2 */}
                    {step === 2 && (
                        <div className="text-center py-10 animate-fade-in-up">
                            <div className="w-20 h-20 border-4 border-neon-red border-t-transparent rounded-full animate-spin mx-auto mb-6 shadow-neon"></div>
                            <h3 className="text-2xl font-bold mb-2">Analyzing Content...</h3>
                            <p className="text-gray-400">Our AI is crafting the perfect script for you.</p>
                            <button onClick={() => setStep(3)} className="mt-8 text-sm text-gray-500 underline">Skip (debug)</button>
                        </div>
                    )}

                    {/* Result Section - Step 3 */}
                    {step === 3 && (
                        <div className="text-center py-5 animate-fade-in-up">
                            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Script Generated!</h3>
                            <div className="bg-black/30 p-6 rounded-lg text-left max-h-60 overflow-y-auto border border-white/10 mb-6">
                                <p className="text-gray-300 whitespace-pre-line">
                                    [Intro]
                                    Welcome back to the channel! Today we are diving deep into the world of...

                                    [Body]
                                    ...
                                </p>
                            </div>
                            <button onClick={() => setStep(1)} className="px-8 py-3 bg-neon-red hover:bg-red-600 rounded-lg font-bold text-white shadow-neon transition-all">
                                Create Another
                            </button>
                        </div>
                    )}

                </div>
            </div>

            {/* Footer / Branding */}
            <div className="absolute bottom-5 text-gray-500 text-sm">
                Powered by <span className="text-neon-red font-semibold">Gemini AI</span>
            </div>
        </div>
    );
};

export default ScriptAutomationLanding;
