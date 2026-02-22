"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, PlusCircle, Film, Settings, Flame } from "lucide-react";

const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/create", label: "Create Video", icon: PlusCircle },
    { href: "/jobs", label: "My Videos", icon: Film },
    { href: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex fixed left-0 top-16 bottom-0 w-60 flex-col border-r border-border bg-background z-40">
                <div className="flex flex-col gap-1 p-3 mt-2">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive
                                        ? "bg-accent/10 text-accent"
                                        : "text-text-secondary hover:text-text-primary hover:bg-surface"
                                    }`}
                            >
                                <item.icon size={18} />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </div>
                <div className="mt-auto p-4 border-t border-border">
                    <div className="flex items-center gap-2.5">
                        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-orange-500 to-orange-600">
                            <Flame className="text-white" size={14} />
                        </div>
                        <div>
                            <p className="text-xs font-medium text-text-secondary">GenForge v1.0</p>
                            <p className="text-[10px] text-text-muted">Built by Trutech</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Tablet Sidebar (icons only) */}
            <aside className="hidden md:flex lg:hidden fixed left-0 top-16 bottom-0 w-16 flex-col items-center border-r border-border bg-background z-40">
                <div className="flex flex-col gap-1 p-2 mt-2">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                title={item.label}
                                className={`flex items-center justify-center rounded-lg p-3 transition-colors ${isActive
                                        ? "bg-accent/10 text-accent"
                                        : "text-text-secondary hover:text-text-primary hover:bg-surface"
                                    }`}
                            >
                                <item.icon size={20} />
                            </Link>
                        );
                    })}
                </div>
            </aside>

            {/* Mobile Bottom Tab Bar */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 border-t border-border bg-background/95 backdrop-blur-xl z-50">
                <div className="flex items-center justify-around py-2">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg transition-colors ${isActive ? "text-accent" : "text-text-muted hover:text-text-secondary"
                                    }`}
                            >
                                <item.icon size={20} />
                                <span className="text-[10px] font-medium">{item.label}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </>
    );
}
