import Navbar from "@/components/Navbar";
import PricingCard from "@/components/PricingCard";
import CreditCalculator from "@/components/CreditCalculator";
import { PRICING_PACKS } from "@/lib/mock-data";

export default function PricingPage() {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <div className="mx-auto max-w-7xl px-6 py-16">
                <h1 className="text-3xl font-bold text-text-primary text-center">
                    Credit Packs
                </h1>
                <p className="mt-3 text-text-secondary text-center">
                    Buy once. Use anytime. No subscriptions, no strings attached.
                </p>

                {/* Pricing Cards */}
                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {PRICING_PACKS.map((pack) => (
                        <PricingCard key={pack.name} {...pack} />
                    ))}
                </div>
                <p className="mt-6 text-center text-sm text-text-muted">
                    Credits never expire · GST included
                </p>

                {/* Credit Calculator */}
                <div className="mt-16">
                    <CreditCalculator />
                </div>

                {/* Cost Reference Table */}
                <div className="mt-16">
                    <h2 className="text-xl font-semibold text-text-primary mb-6">Cost Reference</h2>
                    <div className="overflow-x-auto rounded-xl border border-border">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-border bg-surface">
                                    <th className="px-4 py-3 text-left font-medium text-text-secondary">What you get</th>
                                    <th className="px-4 py-3 text-center font-medium text-text-secondary">Flux + Ken Burns</th>
                                    <th className="px-4 py-3 text-center font-medium text-text-secondary">Wan 2.1</th>
                                    <th className="px-4 py-3 text-center font-medium text-text-secondary">Kling 2.6</th>
                                    <th className="px-4 py-3 text-center font-medium text-text-secondary">Veo 3.1</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    { label: "1-min video (10 scenes)", values: ["30 cr", "110 cr", "190 cr", "310 cr"] },
                                    { label: "3-min video (30 scenes)", values: ["90 cr", "330 cr", "570 cr", "930 cr"] },
                                    { label: "5-min video (50 scenes)", values: ["150 cr", "550 cr", "950 cr", "1,550 cr"] },
                                ].map((row) => (
                                    <tr key={row.label} className="border-b border-border last:border-0 hover:bg-surface/50 transition-colors">
                                        <td className="px-4 py-3 font-medium text-text-primary">{row.label}</td>
                                        {row.values.map((v, i) => (
                                            <td key={i} className="px-4 py-3 text-center text-text-secondary">{v}</td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="mt-3 text-xs text-text-muted">
                        Costs include OpenAI TTS voiceover (1 credit/scene). ElevenLabs adds +2 credits/scene.
                    </p>
                </div>
            </div>
        </div>
    );
}
