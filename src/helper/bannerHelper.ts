export type BannerAgentType = {
    name: string;
    description: string;
};

type BannerAgentSource = {
    name?: string;
    description?: string;
    type?: string;
    category?: { name?: string; description?: string };
};

export const DEFAULT_AGENT_TYPES: BannerAgentType[] = [
    {
        name: "App Builder Agent",
        description: "App-related business types for building, hosting and maintaining web apps and site tooling.",
    },
    { name: "Daily Planning", description: "Plan days, tasks, notes and reminders." },
    { name: "Email and Communication", description: "Manage inboxes, chats and team conversations." },
    { name: "Family, Pets, Household", description: "Family schedules, pet care, household lists and maintenance." },
    {
        name: "Files, Documents, and Notes",
        description: "Organise files, documents, spreadsheets and notes.",
    },
    { name: "Food, Grocery, Shopping", description: "Grocery, food delivery, shopping and restaurant tasks." },
    { name: "Health and Fitness", description: "Fitness, sleep, meals and reminder-only health support." },
    { name: "Learning and Research", description: "Research, study, translation and document search." },
    { name: "Maps, Local Life, Weather", description: "Find places, local services, routes and weather." },
    { name: "Music and Entertainment", description: "Music, playlists, movies, events and streaming help." },
    {
        name: "Personal Finance and Admin",
        description: "Budgets, receipts, invoices, subscriptions and bill reminders.",
    },
    { name: "Smart Home", description: "Control lights, locks, thermostats and home routines." },
    { name: "Social Media", description: "Draft and plan social posts across networks." },
    { name: "Travel", description: "Plan trips, compare prices and watch travel options." },
];

export function getBannerAgentTypes(items: BannerAgentSource[]): BannerAgentType[] {
    if (!Array.isArray(items)) return DEFAULT_AGENT_TYPES;

    const grouped = new Map<string, string>();

    items.forEach((item) => {
        const name = item.name?.trim() || item.category?.name?.trim();
        if (!name) return;

        const description = item.description?.trim() || item.category?.description?.trim();
        if (!grouped.has(name) || (description && !grouped.get(name))) {
            grouped.set(name, description || "");
        }
    });

    const types = Array.from(grouped, ([name, description]) => {
        const fallback = DEFAULT_AGENT_TYPES.find((type) => type.name === name);
        return {
            name,
            description: description || fallback?.description || `${name} services.`,
        };
    }).sort((a, b) => {
        if (a.name === "App Builder Agent") return -1;
        if (b.name === "App Builder Agent") return 1;
        return a.name.localeCompare(b.name);
    });

    return types.length > 0 ? types : DEFAULT_AGENT_TYPES;
}
