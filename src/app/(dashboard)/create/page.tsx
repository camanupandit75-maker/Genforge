"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import {
    Loader2,
    ArrowLeft,
    ArrowRight,
    Zap,
    RefreshCw,
    Download,
    FileText,
    Plus,
    Check,
    Coins,
} from "lucide-react";
import StepIndicator from "@/components/StepIndicator";
import ModelCard from "@/components/ModelCard";
import ChapterSection from "@/components/ChapterSection";
import AnimatedVideoPreview from "@/components/AnimatedVideoPreview";
import ProgressGrid from "@/components/ProgressGrid";
import {
    VIDEO_MODELS,
    VOICE_OPTIONS,
    SUGGESTION_CHIPS,
    MOCK_STORYBOARD,
} from "@/lib/mock-data";

// Simulated log messages for generation
function generateLogMessages(sceneNum: number, totalScenes: number, modelName: string, voiceName: string) {
    const logs = [];
    if (modelName.includes("Flux")) {
        logs.push(`→ replicate.run("black-forest-labs/flux-schnell", { prompt: "scene_${String(sceneNum).padStart(3, "0")}..." })`);
        logs.push(`→ ffmpeg -loop 1 -i image_${String(sceneNum).padStart(3, "0")}.png -vf "zoompan=z='min(zoom+0.0015,1.5)':d=150" clip_${String(sceneNum).padStart(3, "0")}.mp4`);
    } else if (modelName.includes("Wan")) {
        logs.push(`→ replicate.run("wan-ai/wan-2.1", { prompt: "scene_${String(sceneNum).padStart(3, "0")}...", duration: 6 })`);
    } else if (modelName.includes("Kling")) {
        logs.push(`→ kling.generate({ prompt: "scene_${String(sceneNum).padStart(3, "0")}...", model: "kling-v2.6-pro" })`);
    } else {
        logs.push(`→ google.veo.generate({ prompt: "scene_${String(sceneNum).padStart(3, "0")}...", model: "veo-3.1" })`);
    }
    if (voiceName !== "No Voiceover") {
        if (voiceName.includes("OpenAI")) {
            logs.push(`→ openai.audio.speech.create({ input: "narration_${String(sceneNum).padStart(3, "0")}...", voice: "onyx" })`);
        } else {
            logs.push(`→ elevenlabs.generate({ text: "narration_${String(sceneNum).padStart(3, "0")}...", voice: "Rachel" })`);
        }
    }
    logs.push(`✓ Scene ${sceneNum}/${totalScenes} complete`);
    return logs;
}

export default function CreatePage() {
    const router = useRouter();
    const [step, setStep] = useState(1);

    // Step 1 state
    const [topic, setTopic] = useState("");
    const [duration, setDuration] = useState(3);

    // Step 2 state
    const [selectedModel, setSelectedModel] = useState("flux-to-video");
    const [selectedVoice, setSelectedVoice] = useState("openai-tts");
    const [selectedVoiceName, setSelectedVoiceName] = useState("onyx");

    // Step 3 state
    const [isGeneratingScript, setIsGeneratingScript] = useState(false);
    const [storyboard, setStoryboard] = useState<typeof MOCK_STORYBOARD | null>(null);

    // Step 4 state
    const [isGenerating, setIsGenerating] = useState(false);
    const [completedScenes, setCompletedScenes] = useState(0);
    const [currentScene, setCurrentScene] = useState(0);
    const [generationLogs, setGenerationLogs] = useState<string[]>([]);

    // Step 5 state
    const [assemblyStep, setAssemblyStep] = useState(0);
    const [isAssemblyDone, setIsAssemblyDone] = useState(false);

    // Credits
    const [credits, setCredits] = useState(847);

    const logRef = useRef<HTMLDivElement>(null);

    const estimatedScenes = Math.ceil((duration * 60) / 6);
    const model = VIDEO_MODELS.find((m) => m.id === selectedModel)!;
    const voice = VOICE_OPTIONS.find((v) => v.id === selectedVoice)!;
    const totalCredits = estimatedScenes * (model.creditsPerScene + voice.creditsPerScene);
    const hasEnoughCredits = credits >= totalCredits;

    const totalScenesInStoryboard = storyboard
        ? storyboard.chapters.reduce((sum, ch) => sum + ch.scenes.length, 0)
        : estimatedScenes;

    // Scroll log to bottom
    useEffect(() => {
        if (logRef.current) {
            logRef.current.scrollTop = logRef.current.scrollHeight;
        }
    }, [generationLogs]);

    // Step 3: Simulate script generation
    const handleGenerateScript = useCallback(() => {
        setIsGeneratingScript(true);
        setStoryboard(null);
        setTimeout(() => {
            setStoryboard(MOCK_STORYBOARD);
            setIsGeneratingScript(false);
        }, 3000);
    }, []);

    // Step 4: Simulate video generation
    const handleStartGeneration = useCallback(() => {
        setStep(4);
        setIsGenerating(true);
        setCompletedScenes(0);
        setCurrentScene(1);
        setGenerationLogs([`[${new Date().toLocaleTimeString()}] Starting video generation...`]);
        setCredits((prev) => prev - totalCredits);
    }, [totalCredits]);

    useEffect(() => {
        if (!isGenerating || currentScene === 0) return;

        const interval = setInterval(() => {
            setCurrentScene((prev) => {
                if (prev > totalScenesInStoryboard) {
                    clearInterval(interval);
                    setIsGenerating(false);
                    setStep(5);
                    return prev;
                }

                const logs = generateLogMessages(prev, totalScenesInStoryboard, model.name, voice.name);
                setGenerationLogs((existing) => [
                    ...existing,
                    ...logs.map((l) => `[${new Date().toLocaleTimeString()}] ${l}`),
                ]);

                setCompletedScenes(prev);
                return prev + 1;
            });
        }, 1800);

        return () => clearInterval(interval);
    }, [isGenerating, currentScene, totalScenesInStoryboard, model.name, voice.name]);

    // Step 5: Simulate assembly
    const assemblySteps = [
        "Concatenating scenes...",
        "Mixing voiceover + music...",
        "Burning captions...",
        "Final encoding...",
    ];

    useEffect(() => {
        if (step !== 5 || isAssemblyDone) return;

        setAssemblyStep(0);
        const interval = setInterval(() => {
            setAssemblyStep((prev) => {
                if (prev >= assemblySteps.length - 1) {
                    clearInterval(interval);
                    setTimeout(() => setIsAssemblyDone(true), 800);
                    return prev;
                }
                return prev + 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [step, isAssemblyDone]);

    const handleReset = () => {
        setStep(1);
        setTopic("");
        setDuration(3);
        setSelectedModel("flux-to-video");
        setSelectedVoice("openai-tts");
        setSelectedVoiceName("onyx");
        setIsGeneratingScript(false);
        setStoryboard(null);
        setIsGenerating(false);
        setCompletedScenes(0);
        setCurrentScene(0);
        setGenerationLogs([]);
        setAssemblyStep(0);
        setIsAssemblyDone(false);
    };

    return (
        <div className="max-w-4xl mx-auto">
            {/* Step Indicator */}
            <div className="mb-10">
                <StepIndicator currentStep={step} />
            </div>

            {/* STEP 1: Topic */}
            {step === 1 && (
                <div>
                    <h1 className="text-2xl font-bold text-text-primary mb-2">What&apos;s your video about?</h1>
                    <p className="text-sm text-text-secondary mb-6">
                        Describe your video topic in detail. The more specific, the better the result.
                    </p>

                    <textarea
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        placeholder="e.g. A documentary on the history of Somnath Temple — from ancient mythology to modern reconstruction"
                        className="w-full h-36 rounded-xl border border-border bg-card px-4 py-3.5 text-sm text-text-primary placeholder:text-text-muted resize-none focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30 leading-relaxed"
                    />

                    {/* Suggestion Chips */}
                    <div className="mt-4">
                        <p className="text-xs text-text-muted mb-2">Quick suggestions:</p>
                        <div className="flex flex-wrap gap-2">
                            {SUGGESTION_CHIPS.map((chip) => (
                                <button
                                    key={chip}
                                    onClick={() => setTopic(chip)}
                                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${topic === chip
                                        ? "border-accent bg-accent/10 text-accent"
                                        : "border-border text-text-secondary hover:border-text-muted hover:text-text-primary"
                                        }`}
                                >
                                    {chip}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Duration Slider */}
                    <div className="mt-8 rounded-xl border border-border bg-card p-5">
                        <div className="flex items-center justify-between mb-3">
                            <label className="text-sm font-medium text-text-primary">
                                Video Duration
                            </label>
                            <span className="text-sm font-semibold text-accent">{duration} min</span>
                        </div>
                        <input
                            type="range"
                            min={1}
                            max={10}
                            value={duration}
                            onChange={(e) => setDuration(Number(e.target.value))}
                            className="w-full accent-accent"
                        />
                        <div className="flex items-center justify-between mt-2 text-xs text-text-muted">
                            <span>1 min</span>
                            <span>Estimated: {estimatedScenes} scenes</span>
                            <span>10 min</span>
                        </div>
                    </div>

                    {/* Continue Button */}
                    <div className="mt-8 flex justify-end">
                        <button
                            onClick={() => setStep(2)}
                            disabled={!topic.trim()}
                            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            Continue → Choose Models
                            <ArrowRight size={16} />
                        </button>
                    </div>
                </div>
            )}

            {/* STEP 2: Model Selection */}
            {step === 2 && (
                <div>
                    <h1 className="text-2xl font-bold text-text-primary mb-2">Choose Your Models</h1>
                    <p className="text-sm text-text-secondary mb-8">
                        Select a video model and voiceover option. Higher quality costs more credits.
                    </p>

                    {/* Video Model */}
                    <div className="mb-8">
                        <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">
                            Video Model
                        </h2>
                        <div className="grid gap-3 sm:grid-cols-2">
                            {VIDEO_MODELS.map((m) => (
                                <ModelCard
                                    key={m.id}
                                    {...m}
                                    selected={selectedModel === m.id}
                                    onSelect={() => setSelectedModel(m.id)}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Voiceover */}
                    <div className="mb-8">
                        <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">
                            Voiceover
                        </h2>
                        <div className="grid gap-3 sm:grid-cols-3">
                            {VOICE_OPTIONS.map((v) => (
                                <button
                                    key={v.id}
                                    onClick={() => {
                                        setSelectedVoice(v.id);
                                        if (v.voices.length > 0) setSelectedVoiceName(v.voices[0]);
                                    }}
                                    className={`text-left rounded-xl border p-4 transition-all ${selectedVoice === v.id
                                        ? "border-accent bg-accent/5 ring-1 ring-accent/20"
                                        : "border-border bg-card hover:border-text-muted"
                                        }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <h4 className="font-semibold text-text-primary text-sm">{v.name}</h4>
                                        {selectedVoice === v.id && (
                                            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-accent">
                                                <Check size={12} className="text-white" />
                                            </div>
                                        )}
                                    </div>
                                    <span className="mt-1 inline-block rounded-md bg-surface px-2 py-0.5 text-xs font-medium text-accent">
                                        {v.creditsPerScene} cr/scene
                                    </span>
                                </button>
                            ))}
                        </div>

                        {/* Voice Name Chips */}
                        {voice.voices.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-2">
                                {voice.voices.map((v) => (
                                    <button
                                        key={v}
                                        onClick={() => setSelectedVoiceName(v)}
                                        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${selectedVoiceName === v
                                            ? "bg-accent/10 text-accent border border-accent/30"
                                            : "bg-surface text-text-secondary border border-border hover:border-text-muted hover:text-text-primary"
                                            }`}
                                    >
                                        {v}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Cost Estimate Panel */}
                    <div className="rounded-xl border border-border bg-card p-5">
                        <h3 className="text-sm font-semibold text-text-secondary mb-3">Cost Estimate</h3>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                            <div className="text-sm text-text-secondary">
                                <span className="font-medium text-text-primary">{estimatedScenes} scenes</span>
                                {" × ("}
                                <span className="text-accent">{model.creditsPerScene}</span>
                                {" + "}
                                <span className="text-accent">{voice.creditsPerScene}</span>
                                {") = "}
                                <span className="text-lg font-bold text-accent">{totalCredits} credits</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Coins size={14} className={hasEnoughCredits ? "text-success" : "text-error"} />
                                <span className={`text-sm font-medium ${hasEnoughCredits ? "text-success" : "text-error"}`}>
                                    {credits} available
                                </span>
                                {!hasEnoughCredits && (
                                    <button className="ml-2 text-xs text-accent hover:text-accent-hover font-medium">
                                        Buy Credits
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-8 flex items-center justify-between">
                        <button
                            onClick={() => setStep(1)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-text-secondary hover:text-text-primary hover:border-text-muted transition-all"
                        >
                            <ArrowLeft size={16} />
                            Back
                        </button>
                        <button
                            onClick={() => {
                                setStep(3);
                                handleGenerateScript();
                            }}
                            disabled={!hasEnoughCredits}
                            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            Generate Script with AI →
                        </button>
                    </div>
                </div>
            )}

            {/* STEP 3: Review Script */}
            {step === 3 && (
                <div>
                    {isGeneratingScript ? (
                        <div className="flex flex-col items-center justify-center py-20">
                            <Loader2 size={40} className="text-accent animate-spin mb-4" />
                            <h2 className="text-xl font-semibold text-text-primary">
                                Gemini is writing your storyboard...
                            </h2>
                            <p className="mt-2 text-sm text-text-secondary text-center max-w-md">
                                Creating {estimatedScenes} scenes across chapters with visual prompts,
                                narration, and camera directions
                            </p>
                        </div>
                    ) : storyboard ? (
                        <div>
                            <h1 className="text-2xl font-bold text-text-primary mb-1">
                                {storyboard.title}
                            </h1>
                            <p className="text-sm text-text-secondary mb-6">
                                Review your storyboard below. You can regenerate or proceed to generation.
                            </p>

                            {/* Style Anchor */}
                            <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-4 mb-6">
                                <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1">
                                    Style Anchor — applied to every scene for visual consistency
                                </p>
                                <p className="text-sm text-amber-300/80 font-mono">
                                    {storyboard.style_anchor}
                                </p>
                            </div>

                            {/* Chapters */}
                            <div className="space-y-4 mb-8">
                                {storyboard.chapters.map((chapter) => (
                                    <ChapterSection key={chapter.id} {...chapter} />
                                ))}
                            </div>

                            {/* Actions */}
                            <div className="flex flex-col sm:flex-row items-center gap-3 justify-between">
                                <button
                                    onClick={() => setStep(2)}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-text-secondary hover:text-text-primary hover:border-text-muted transition-all"
                                >
                                    <ArrowLeft size={16} />
                                    Back
                                </button>
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={handleGenerateScript}
                                        className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-text-secondary hover:text-text-primary hover:border-text-muted transition-all"
                                    >
                                        <RefreshCw size={14} />
                                        Regenerate Script
                                    </button>
                                    <button
                                        onClick={handleStartGeneration}
                                        className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
                                    >
                                        <Zap size={16} />
                                        Start Generation ({totalCredits} credits)
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : null}
                </div>
            )}

            {/* STEP 4: Generating */}
            {step === 4 && (
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <Zap size={20} className="text-accent" />
                        <h1 className="text-2xl font-bold text-text-primary">
                            Generating... Scene {Math.min(currentScene, totalScenesInStoryboard)}/{totalScenesInStoryboard}
                        </h1>
                    </div>
                    <p className="text-sm text-text-secondary mb-6">
                        Sit back while we generate your video. This typically takes a few minutes.
                    </p>

                    {/* Progress Bar */}
                    <div className="mb-6">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-text-muted">Progress</span>
                            <span className="text-xs font-medium text-accent">
                                {Math.round((completedScenes / totalScenesInStoryboard) * 100)}%
                            </span>
                        </div>
                        <div className="h-2 rounded-full bg-surface overflow-hidden">
                            <div
                                className="h-full rounded-full bg-accent transition-all duration-500"
                                style={{ width: `${(completedScenes / totalScenesInStoryboard) * 100}%` }}
                            />
                        </div>
                    </div>

                    {/* Scene Grid */}
                    <div className="mb-6">
                        <ProgressGrid
                            totalScenes={totalScenesInStoryboard}
                            completedScenes={completedScenes}
                            currentScene={currentScene}
                        />
                    </div>

                    {/* Live Log */}
                    <div className="rounded-xl border border-border bg-card overflow-hidden">
                        <div className="px-4 py-2.5 border-b border-border bg-surface">
                            <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
                                Live Generation Log
                            </span>
                        </div>
                        <div
                            ref={logRef}
                            className="h-48 overflow-y-auto p-4 font-mono text-xs leading-relaxed"
                        >
                            {generationLogs.map((log, i) => (
                                <div
                                    key={i}
                                    className={`${log.includes("✓")
                                        ? "text-success"
                                        : log.includes("→")
                                            ? "text-text-secondary"
                                            : "text-text-muted"
                                        }`}
                                >
                                    {log}
                                </div>
                            ))}
                            {isGenerating && (
                                <div className="flex items-center gap-2 text-accent mt-1">
                                    <Loader2 size={12} className="animate-spin" />
                                    <span>Processing...</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* STEP 5: Assembly & Done */}
            {step === 5 && (
                <div>
                    {!isAssemblyDone ? (
                        <div className="flex flex-col items-center justify-center py-16">
                            <h2 className="text-xl font-semibold text-text-primary mb-8">
                                Assembling Your Video
                            </h2>
                            <div className="w-full max-w-sm space-y-4">
                                {assemblySteps.map((stepName, i) => (
                                    <div key={stepName} className="flex items-center gap-3">
                                        {i < assemblyStep ? (
                                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-success">
                                                <Check size={14} className="text-white" />
                                            </div>
                                        ) : i === assemblyStep ? (
                                            <Loader2 size={20} className="text-accent animate-spin flex-shrink-0" />
                                        ) : (
                                            <div className="h-6 w-6 rounded-full border border-border bg-surface" />
                                        )}
                                        <span
                                            className={`text-sm ${i <= assemblyStep ? "text-text-primary" : "text-text-muted"
                                                }`}
                                        >
                                            {stepName}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center text-center py-12">
                            {/* Success Checkmark */}
                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-success/20 mb-6">
                                <Check size={36} className="text-success" />
                            </div>

                            <h1 className="text-2xl font-bold text-text-primary mb-2">
                                Video Ready!
                            </h1>
                            <p className="text-sm text-text-secondary mb-8">
                                {storyboard?.title || "Your video"} has been generated successfully.
                            </p>

                            {/* Stats */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-xl mb-8">
                                {[
                                    { label: "Duration", value: `${duration} min` },
                                    { label: "Scenes", value: totalScenesInStoryboard.toString() },
                                    { label: "Model", value: model.name },
                                    { label: "Credits", value: totalCredits.toString() },
                                ].map((stat) => (
                                    <div key={stat.label} className="rounded-xl border border-border bg-card p-3">
                                        <p className="text-xs text-text-muted">{stat.label}</p>
                                        <p className="text-sm font-semibold text-text-primary mt-0.5">{stat.value}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Video Preview */}
                            <div className="w-full max-w-xl mb-8">
                                <AnimatedVideoPreview size="lg" />
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row items-center gap-3">
                                <button className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors">
                                    <Download size={16} />
                                    Download MP4
                                </button>
                                <button
                                    onClick={() => router.push(`/jobs/job-001`)}
                                    className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-text-secondary hover:text-text-primary hover:border-text-muted transition-all"
                                >
                                    <FileText size={16} />
                                    View Storyboard
                                </button>
                                <button
                                    onClick={handleReset}
                                    className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-text-secondary hover:text-text-primary hover:border-text-muted transition-all"
                                >
                                    <Plus size={16} />
                                    New Video
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
