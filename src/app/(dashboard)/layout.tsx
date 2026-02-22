import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-background">
            <Navbar showCredits />
            <Sidebar />
            <main className="lg:pl-60 md:pl-16 pb-20 md:pb-0">
                <div className="p-6">{children}</div>
            </main>
        </div>
    );
}
