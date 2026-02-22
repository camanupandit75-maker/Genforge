"use client";

import { useState } from "react";
import { User, Key, CreditCard, SlidersHorizontal, Copy, RefreshCw, Eye, EyeOff } from "lucide-react";
import { MOCK_TRANSACTIONS, VIDEO_MODELS, VOICE_OPTIONS, DASHBOARD_STATS } from "@/lib/mock-data";

export default function SettingsPage() {
    const [showApiKey, setShowApiKey] = useState(false);
    const [copied, setCopied] = useState(false);
    const [defaultModel, setDefaultModel] = useState("flux-to-video");
    const [defaultVoice, setDefaultVoice] = useState("openai-tts");
    const [defaultDuration, setDefaultDuration] = useState(3);

    const apiKey = "gf_sk_7x9k2m4n8p1q3r5t...";
    const maskedKey = "gf_sk_••••••••••••••••";

    const handleCopy = () => {
        navigator.clipboard.writeText("gf_sk_7x9k2m4n8p1q3r5t6u8v0w2y4z");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="max-w-3xl">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-text-primary">Settings</h1>
                <p className="mt-1 text-sm text-text-secondary">Manage your account, API key, and preferences.</p>
            </div>

            <div className="space-y-8">
                {/* Profile */}
                <section className="rounded-xl border border-border bg-card p-6">
                    <div className="flex items-center gap-2 mb-5">
                        <User size={18} className="text-accent" />
                        <h2 className="text-lg font-semibold text-text-primary">Profile</h2>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-1.5">Name</label>
                            <input
                                type="text"
                                value="Shweta Pandit"
                                readOnly
                                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary cursor-not-allowed opacity-60"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-1.5">Email</label>
                            <input
                                type="email"
                                value="shweta@trutech.in"
                                readOnly
                                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary cursor-not-allowed opacity-60"
                            />
                        </div>
                    </div>
                </section>

                {/* API Key */}
                <section className="rounded-xl border border-border bg-card p-6">
                    <div className="flex items-center gap-2 mb-5">
                        <Key size={18} className="text-accent" />
                        <h2 className="text-lg font-semibold text-text-primary">API Key</h2>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex-1 rounded-lg border border-border bg-surface px-3 py-2.5 font-mono text-sm text-text-secondary">
                            {showApiKey ? apiKey : maskedKey}
                        </div>
                        <button
                            onClick={() => setShowApiKey(!showApiKey)}
                            className="rounded-lg border border-border p-2.5 text-text-muted hover:text-text-primary hover:border-text-muted transition-all"
                            title={showApiKey ? "Hide" : "Show"}
                        >
                            {showApiKey ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                        <button
                            onClick={handleCopy}
                            className="rounded-lg border border-border p-2.5 text-text-muted hover:text-text-primary hover:border-text-muted transition-all"
                            title="Copy"
                        >
                            <Copy size={16} />
                        </button>
                        <button className="rounded-lg border border-border p-2.5 text-text-muted hover:text-text-primary hover:border-text-muted transition-all" title="Regenerate">
                            <RefreshCw size={16} />
                        </button>
                    </div>
                    {copied && <p className="mt-2 text-xs text-success">Copied to clipboard!</p>}
                </section>

                {/* Billing */}
                <section className="rounded-xl border border-border bg-card p-6">
                    <div className="flex items-center gap-2 mb-5">
                        <CreditCard size={18} className="text-accent" />
                        <h2 className="text-lg font-semibold text-text-primary">Billing</h2>
                    </div>
                    <div className="rounded-lg bg-surface border border-border p-4 mb-5">
                        <p className="text-sm text-text-secondary">Current Balance</p>
                        <p className="text-2xl font-bold text-success">{DASHBOARD_STATS.creditsRemaining} credits</p>
                    </div>
                    <h3 className="text-sm font-medium text-text-secondary mb-3">Transaction History</h3>
                    <div className="rounded-lg border border-border overflow-hidden">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-border bg-surface">
                                    <th className="px-4 py-2.5 text-left font-medium text-text-muted">Date</th>
                                    <th className="px-4 py-2.5 text-left font-medium text-text-muted">Description</th>
                                    <th className="px-4 py-2.5 text-right font-medium text-text-muted">Amount</th>
                                    <th className="px-4 py-2.5 text-right font-medium text-text-muted">Balance</th>
                                </tr>
                            </thead>
                            <tbody>
                                {MOCK_TRANSACTIONS.map((tx, i) => (
                                    <tr key={i} className="border-b border-border last:border-0 hover:bg-surface/50 transition-colors">
                                        <td className="px-4 py-2.5 text-text-muted">{tx.date}</td>
                                        <td className="px-4 py-2.5 text-text-secondary">{tx.description}</td>
                                        <td className={`px-4 py-2.5 text-right font-medium ${tx.amount.startsWith("+") ? "text-success" : "text-error"}`}>
                                            {tx.amount}
                                        </td>
                                        <td className="px-4 py-2.5 text-right text-text-secondary">{tx.balance}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Preferences */}
                <section className="rounded-xl border border-border bg-card p-6">
                    <div className="flex items-center gap-2 mb-5">
                        <SlidersHorizontal size={18} className="text-accent" />
                        <h2 className="text-lg font-semibold text-text-primary">Preferences</h2>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-3">
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-1.5">Default Video Model</label>
                            <select
                                value={defaultModel}
                                onChange={(e) => setDefaultModel(e.target.value)}
                                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30"
                            >
                                {VIDEO_MODELS.map((m) => (
                                    <option key={m.id} value={m.id}>{m.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-1.5">Default Voice</label>
                            <select
                                value={defaultVoice}
                                onChange={(e) => setDefaultVoice(e.target.value)}
                                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30"
                            >
                                {VOICE_OPTIONS.map((v) => (
                                    <option key={v.id} value={v.id}>{v.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-1.5">Default Duration: {defaultDuration} min</label>
                            <input
                                type="range"
                                min={1}
                                max={10}
                                value={defaultDuration}
                                onChange={(e) => setDefaultDuration(Number(e.target.value))}
                                className="w-full accent-accent mt-1"
                            />
                        </div>
                    </div>
                    <button className="mt-5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors">
                        Save Preferences
                    </button>
                </section>
            </div>
        </div>
    );
}
