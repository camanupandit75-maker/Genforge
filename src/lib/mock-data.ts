export const VIDEO_MODELS = [
    {
        id: "flux-to-video",
        name: "Flux + Ken Burns",
        creditsPerScene: 2,
        speed: "~5s",
        quality: "Good",
        description: "Image → animated with camera movements",
    },
    {
        id: "wan-2.1",
        name: "Wan 2.1",
        creditsPerScene: 10,
        speed: "~60s",
        quality: "Great",
        description: "Real AI video generation",
    },
    {
        id: "kling-2.6",
        name: "Kling 2.6 Pro",
        creditsPerScene: 18,
        speed: "~90s",
        quality: "Excellent",
        description: "High-quality AI video",
    },
    {
        id: "veo-3.1",
        name: "Google Veo 3.1",
        creditsPerScene: 30,
        speed: "~120s",
        quality: "Premium",
        description: "Best quality with built-in audio",
    },
];

export const VOICE_OPTIONS = [
    {
        id: "openai-tts",
        name: "OpenAI TTS HD",
        creditsPerScene: 1,
        voices: ["onyx", "nova", "alloy", "echo", "fable", "shimmer"],
    },
    {
        id: "elevenlabs",
        name: "ElevenLabs",
        creditsPerScene: 3,
        voices: ["Rachel", "Drew", "Clyde", "Domi", "Bella"],
    },
    {
        id: "none",
        name: "No Voiceover",
        creditsPerScene: 0,
        voices: [],
    },
];

export const PRICING_PACKS = [
    {
        name: "Starter",
        credits: 100,
        price: 399,
        perCredit: "₹3.99",
        popular: false,
    },
    {
        name: "Creator",
        credits: 500,
        price: 1599,
        perCredit: "₹3.20",
        popular: true,
    },
    {
        name: "Pro",
        credits: 1500,
        price: 3999,
        perCredit: "₹2.67",
        popular: false,
    },
    {
        name: "Studio",
        credits: 5000,
        price: 9999,
        perCredit: "₹2.00",
        popular: false,
    },
];

export const MODEL_SHOWCASE = [
    { name: "Flux Schnell", price: "$0.003/image", speed: "Fast", quality: "Good", type: "Image" },
    { name: "Flux Pro", price: "$0.055/image", speed: "Medium", quality: "Great", type: "Image" },
    { name: "Kling 2.6", price: "$0.45/clip", speed: "Slow", quality: "Excellent", type: "Video" },
    { name: "Wan 2.1", price: "$0.25/clip", speed: "Medium", quality: "Great", type: "Video" },
    { name: "Veo 3.1", price: "$1.30/clip", speed: "Slow", quality: "Premium", type: "Video" },
    { name: "OpenAI TTS", price: "$0.015/1k chars", speed: "Fast", quality: "Great", type: "Voice" },
    { name: "ElevenLabs", price: "$0.30/1k chars", speed: "Fast", quality: "Premium", type: "Voice" },
];

export const SUGGESTION_CHIPS = [
    "Somnath Temple documentary",
    "History of Indian Railways",
    "Yoga for beginners guide",
    "Rajasthan travel vlog",
    "Indian startup ecosystem",
];

export const MOCK_STORYBOARD = {
    title: "Somnath - The Eternal Temple",
    style_anchor:
        "cinematic documentary, warm golden light, shallow depth of field, 4K film grain, Indian temple architecture",
    chapters: [
        {
            id: 1,
            title: "The Sacred Shore",
            scenes: [
                {
                    scene: 1,
                    duration: 6,
                    narration:
                        "On Gujarat's western coast, where the Arabian Sea meets ancient stone, stands a temple destroyed and rebuilt seven times.",
                    visual_prompt:
                        "Aerial view of Arabian Sea coastline at golden hour, Somnath temple visible in distance, waves crashing on rocky shore, cinematic documentary, warm golden light, shallow depth of field, 4K film grain, Indian temple architecture",
                    camera: "slow_zoom_in",
                    mood: "golden_hour",
                    transition: "fade_in",
                },
                {
                    scene: 2,
                    duration: 5,
                    narration:
                        "This is Somnath, the first of twelve Jyotirlingas, so sacred that empires rose and fell trying to claim it.",
                    visual_prompt:
                        "Grand facade of Somnath temple at sunset, intricate Chalukya stone carvings, temple flag fluttering, cinematic documentary, warm golden light, shallow depth of field, 4K film grain, Indian temple architecture",
                    camera: "pan_right",
                    mood: "golden_hour",
                    transition: "cut",
                },
                {
                    scene: 3,
                    duration: 6,
                    narration:
                        "Every evening, thousands gather for the aarti ceremony, as pilgrims have done here for over two thousand years.",
                    visual_prompt:
                        "Crowd of devotees at Somnath temple evening aarti, hundreds of oil lamps glowing, priests performing rituals, cinematic documentary, warm golden light, shallow depth of field, 4K film grain, Indian temple architecture",
                    camera: "tracking",
                    mood: "warm_lamplight",
                    transition: "crossfade",
                },
            ],
        },
        {
            id: 2,
            title: "Seven Times Fallen",
            scenes: [
                {
                    scene: 4,
                    duration: 6,
                    narration:
                        "In 1026 AD, Mahmud of Ghazni marched across the Thar Desert with thirty thousand soldiers to seize the temple's legendary wealth.",
                    visual_prompt:
                        "Vast desert landscape with dust clouds, medieval army marching across Thar Desert, dramatic sky, cinematic documentary, warm golden light, shallow depth of field, 4K film grain, Indian temple architecture",
                    camera: "aerial",
                    mood: "dramatic",
                    transition: "cut",
                },
                {
                    scene: 5,
                    duration: 5,
                    narration:
                        "Seven times destroyed, seven times rebuilt. The temple became a symbol not of loss, but of unbreakable faith.",
                    visual_prompt:
                        "Time-lapse of temple rebuilt from ruins, stones placed one by one, structure rising to full glory, cinematic documentary, warm golden light, shallow depth of field, 4K film grain, Indian temple architecture",
                    camera: "slow_zoom_out",
                    mood: "hopeful",
                    transition: "dissolve",
                },
            ],
        },
        {
            id: 3,
            title: "The Resurrection",
            scenes: [
                {
                    scene: 6,
                    duration: 6,
                    narration:
                        "In 1947, Sardar Patel stood among the ruins and pledged Somnath would rise again. Reconstruction began in 1951.",
                    visual_prompt:
                        "Historic recreation of 1947 India, dignified leader before temple ruins at dawn, Indian flag visible, cinematic documentary, warm golden light, shallow depth of field, 4K film grain, Indian temple architecture",
                    camera: "dolly_in",
                    mood: "dawn",
                    transition: "cut",
                },
                {
                    scene: 7,
                    duration: 6,
                    narration:
                        "Today Somnath stands sixty meters tall, a beacon visible from far out at sea. As long as faith remains, the temple will always rise.",
                    visual_prompt:
                        "Majestic Somnath temple at twilight, warm lights against purple sky, Arabian Sea in background, devotee silhouette, cinematic documentary, warm golden light, shallow depth of field, 4K film grain, Indian temple architecture",
                    camera: "slow_zoom_out",
                    mood: "twilight",
                    transition: "fade_to_black",
                },
            ],
        },
    ],
};

export type JobStatus = "completed" | "processing" | "queued" | "failed";

export interface Job {
    id: string;
    title: string;
    scenes: number;
    duration: string;
    model: string;
    status: JobStatus;
    creditsUsed: number;
    date: string;
    progress?: number;
}

export const MOCK_JOBS: Job[] = [
    {
        id: "job-001",
        title: "Somnath - The Eternal Temple",
        scenes: 7,
        duration: "0:40",
        model: "Flux + Ken Burns",
        status: "completed",
        creditsUsed: 21,
        date: "2026-02-22",
    },
    {
        id: "job-002",
        title: "Indian Railways — A Journey Through Time",
        scenes: 12,
        duration: "1:12",
        model: "Wan 2.1",
        status: "processing",
        creditsUsed: 132,
        date: "2026-02-22",
        progress: 65,
    },
    {
        id: "job-003",
        title: "Yoga for Beginners — Sun Salutation Guide",
        scenes: 15,
        duration: "1:30",
        model: "Kling 2.6 Pro",
        status: "completed",
        creditsUsed: 285,
        date: "2026-02-21",
    },
    {
        id: "job-004",
        title: "Rajasthan — Colors of the Desert",
        scenes: 10,
        duration: "1:00",
        model: "Flux + Ken Burns",
        status: "queued",
        creditsUsed: 0,
        date: "2026-02-21",
    },
    {
        id: "job-005",
        title: "Startup India — The New Wave",
        scenes: 8,
        duration: "0:48",
        model: "Google Veo 3.1",
        status: "failed",
        creditsUsed: 120,
        date: "2026-02-20",
    },
];

export const DASHBOARD_STATS = {
    videosCreated: 12,
    totalDuration: "4h 20m",
    creditsUsed: 1653,
    creditsRemaining: 847,
};

export const MOCK_TRANSACTIONS = [
    { date: "2026-02-20", type: "Purchase", description: "Creator Pack — 500 credits", amount: "+500", balance: 847 },
    { date: "2026-02-19", type: "Usage", description: "Rajasthan Travel Vlog generation", amount: "-30", balance: 347 },
    { date: "2026-02-18", type: "Usage", description: "Yoga Guide generation", amount: "-285", balance: 377 },
    { date: "2026-02-15", type: "Purchase", description: "Starter Pack — 100 credits", amount: "+100", balance: 662 },
    { date: "2026-02-14", type: "Usage", description: "Indian Railways documentary", amount: "-132", balance: 562 },
    { date: "2026-02-10", type: "Signup Bonus", description: "Welcome bonus — 50 free credits", amount: "+50", balance: 694 },
];

export const MOCK_JOB_LOGS = [
    { time: "18:04:32", event: "Job created", type: "info" as const },
    { time: "18:04:33", event: "Script generation started (Gemini 2.0 Flash)", type: "info" as const },
    { time: "18:04:36", event: "Storyboard generated — 3 chapters, 7 scenes", type: "success" as const },
    { time: "18:04:37", event: "Scene 1/7 — Generating image with Flux Schnell", type: "info" as const },
    { time: "18:04:40", event: "Scene 1/7 — Applying Ken Burns animation", type: "info" as const },
    { time: "18:04:42", event: "Scene 1/7 — Generating voiceover (OpenAI TTS, onyx)", type: "info" as const },
    { time: "18:04:44", event: "Scene 1/7 ✓ Complete", type: "success" as const },
    { time: "18:04:45", event: "Scene 2/7 — Generating image with Flux Schnell", type: "info" as const },
    { time: "18:04:48", event: "Scene 2/7 ✓ Complete", type: "success" as const },
    { time: "18:04:49", event: "Scene 3/7 — Generating image with Flux Schnell", type: "info" as const },
    { time: "18:04:52", event: "Scene 3/7 ✓ Complete", type: "success" as const },
    { time: "18:04:53", event: "Scene 4/7 ✓ Complete", type: "success" as const },
    { time: "18:04:56", event: "Scene 5/7 ✓ Complete", type: "success" as const },
    { time: "18:04:59", event: "Scene 6/7 ✓ Complete", type: "success" as const },
    { time: "18:05:02", event: "Scene 7/7 ✓ Complete", type: "success" as const },
    { time: "18:05:03", event: "All scenes generated — starting assembly", type: "info" as const },
    { time: "18:05:04", event: "Concatenating 7 scene clips...", type: "info" as const },
    { time: "18:05:06", event: "Mixing voiceover + background music...", type: "info" as const },
    { time: "18:05:08", event: "Burning captions...", type: "info" as const },
    { time: "18:05:10", event: "Final encoding (H.264, 1080p)...", type: "info" as const },
    { time: "18:05:12", event: "✅ Video complete — somnath_eternal_temple.mp4 (40s, 21 credits)", type: "success" as const },
];
