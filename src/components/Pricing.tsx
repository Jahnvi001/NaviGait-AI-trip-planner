    "use client";

    import { Check, Sparkles, Zap, Crown } from "lucide-react";
    import Link from "next/link";
    import ScrollReveal from "./ScrollReveal";

    const PLANS = [
    {
        name: "Explorer",
        icon: Zap,
        price: "Free",
        features: ["3 trips/month", "Basic AI itinerary", "Standard destinations", "Community support"],
        cta: "Get Started",
        href: "/sign-up",
        gradient: "from-slate-500 to-gray-500",
        highlight: false,
    },
    {
        name: "Voyager",
        icon: Sparkles,
        price: "₹99",
        period: "/mo",
        features: ["Unlimited trips", "Advanced AI + Events", "Photo spot guide", "Offline mode", "Priority support"],
        cta: "Start Free Trial",
        href: "/sign-up",
        gradient: "from-indigo-500 to-violet-500",
        highlight: true,
    },
    {
        name: "Nomad",
        icon: Crown,
        price: "₹199",
        period: "/mo",
        features: ["Everything in Voyager", "Team/family sharing", "API access", "Custom integrations", "Dedicated support"],
        cta: "Contact Us",
        href: "/sign-up",
        gradient: "from-amber-500 to-orange-500",
        highlight: false,
    },
    ];

    export default function Pricing() {
    return (
        <section id="pricing" className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
            <ScrollReveal>
            <div className="text-center mb-16">
                <span className="text-xs font-semibold text-violet-400 uppercase tracking-[0.15em]">
                Simple Pricing
                </span>
                <h2 className="text-4xl md:text-5xl font-bold mt-3 text-main">
                Choose Your Adventure
                </h2>
                <p className="text-dim mt-4 max-w-xl mx-auto text-lg">
                Start free, upgrade when you need more
                </p>
            </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map((plan, i) => (
                <ScrollReveal key={plan.name} delay={i * 150}>
                <div
                    className={`relative rounded-3xl p-8 flex flex-col h-full ${
                    plan.highlight ? "ring-2 ring-indigo-500" : ""
                    }`}
                    style={{
                    background: "var(--bg-card)",
                    border: plan.highlight ? "none" : "1px solid var(--border-color)",
                    boxShadow: plan.highlight
                        ? "0 20px 60px rgba(99,102,241,0.2)"
                        : "var(--card-shadow)",
                    }}
                >
                    {plan.highlight && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-xs font-bold tracking-wider uppercase shadow-lg">
                        Most Popular
                    </div>
                    )}

                    <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center text-white mb-4 shadow-lg`}
                    >
                    <plan.icon className="w-6 h-6" />
                    </div>

                    <h3 className="text-xl font-bold text-main mb-1">{plan.name}</h3>

                    <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl font-bold text-main">{plan.price}</span>
                    {plan.period && <span className="text-dim text-sm">{plan.period}</span>}
                    </div>

                    <div className="flex-1 space-y-3 mb-8">
                    {plan.features.map((f) => (
                        <div key={f} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-emerald-500/15 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 text-emerald-500" />
                        </div>
                        <span className="text-sm text-sub">{f}</span>
                        </div>
                    ))}
                    </div>

                    <Link
                    href={plan.href}
                    className={`block text-center py-3.5 rounded-xl font-semibold text-sm transition-all no-underline ${
                        plan.highlight
                        ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5"
                        : "text-main hover:-translate-y-0.5"
                    }`}
                    style={
                        !plan.highlight
                        ? { background: "var(--input-bg)", border: "1px solid var(--input-border)" }
                        : {}
                    }
                    >
                    {plan.cta}
                    </Link>
                </div>
                </ScrollReveal>
            ))}
            </div>

            <div className="text-center mt-8">
            <Link href="/pricing" className="text-sm text-sub hover:text-main transition-colors no-underline">
                View full pricing details & FAQ →
            </Link>
            </div>
        </div>
        </section>
    );
    }