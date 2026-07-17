"use client";

import {Menu, X} from "lucide-react";
import {useTranslations} from "next-intl";
import {useState} from "react";
import {BrandLogo} from "@/components/layout/brand-logo";
import {LocaleSwitcher} from "@/components/layout/locale-switcher";
import {ThemeToggle} from "@/components/layout/theme-toggle";
import {Button} from "@/components/ui/button";

const NAV_IDS = [
    "services",
    "process",
    // "work",
    "contact"
] as const;

export function SiteHeader() {
    const t = useTranslations("nav");
    const [open, setOpen] = useState(false);

    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
            <a
                href="#content"
                className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2"
            >
                {t("skipToContent")}
            </a>

            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
                <a href="#top" aria-label="Terminova">
                    <BrandLogo className="flex items-center"/>
                </a>

                <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
                    {NAV_IDS.map((id) => (
                        <a
                            key={id}
                            href={`#${id}`}
                            className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
                        >
                            {t(id)}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2 md:gap-3">
                    <LocaleSwitcher/>
                    <ThemeToggle/>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden"
                        aria-expanded={open}
                        aria-label={open ? t("closeMenu") : t("openMenu")}
                        onClick={() => setOpen((v) => !v)}
                    >
                        {open ? (
                            <X className="size-5" aria-hidden/>
                        ) : (
                            <Menu className="size-5" aria-hidden/>
                        )}
                    </Button>
                </div>
            </div>

            {open && (
                <nav
                    aria-label="Main"
                    className="border-t border-border/60 bg-background/95 px-6 py-4 backdrop-blur-md md:hidden"
                >
                    <ul className="space-y-3">
                        {NAV_IDS.map((id) => (
                            <li key={id}>
                                <a
                                    href={`#${id}`}
                                    onClick={() => setOpen(false)}
                                    className="block py-1 font-mono text-sm uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    {t(id)}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
        </header>
    );
}
