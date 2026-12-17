'use client';

import Link from "next/link";
import { Table2, Home, Search } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="w-full border-b bg-background/80 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                        <Search className="h-5 w-5" />
                    </div>

                    <span className="text-lg font-bold tracking-tight">
                        Table Talk
                    </span>
                </Link>

                {/* Navigation */}
                <div className="flex items-center gap-2">

                    <Link
                        href="/"
                        className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                            pathname === "/"
                                ? "bg-primary/10 text-primary"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                    >
                        <Home className="h-4 w-4" />
                        Home
                    </Link>

                    <Link
                        href="/tables"
                        className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                            pathname.startsWith("/tables")
                                ? "bg-primary text-primary-foreground shadow-sm"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                    >
                        <Table2 className="h-4 w-4" />
                        Manage Tables
                    </Link>

                </div>
            </div>
        </nav>
    );
}