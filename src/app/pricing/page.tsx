    "use client";

    import Navbar from "@/src/components/Navbar";
    import Footer from "@/src/components/Footer";
    import BackToTop from "@/src/components/BackToTop";
    import { Check, X, Sparkles, Zap, Crown } from "lucide-react";
    import { useState } from "react";
    import Link from "next/link";

    const PLANS = [
    {
        name: "Explorer",
        icon: Zap,
        price: { monthly: "Free", yearly: "Free" },
        description: "Perfect for trying out AI trip planning",
        gradient: "from-slate-500 to-gray-500",
        features: [
        { name: "3 trips per month", included: true },
        { name: "Basic AI itinerary", included: true },
        { name: "Standard destinations", included: true },
        { name: "Community support", included: true },
        { name: "Local events integration", included: false },
        { name: "Photo spot guide", included: false },
        { name: "Offline mode", included: false },
        { name: "Budget comparison", included: false },
        ],
        cta: "Get Started Free",
        href: "/sign-up",
        highlight: false,
    },
    {
        name: "Voyager",
        icon: Sparkles,
        price: { monthly: "$9", yearly: "$7" },
        description: "For passionate travelers who want the full experience",
        gradient: "from-indigo-500 to-violet-500",
        features: [
        { name: "Unlimited trips", included: true },
        { name: "Advanced AI itinerary", included: true },
        { name: "All destinations worldwide", included: true },
        { name: "Priority support", included: true },
        { name: "Local events integration", included: true },
        { name: "Photo spot guide", included: true },
        { name: "Offline mode", included: true },
        { name: "Budget comparison", included: true },
        ],
        cta: "Start Free Trial",
        href: "/sign-up",
        highlight: true,
    },
    {
        name: "Nomad",
        icon: Crown,
        price: { monthly: "$24", yearly: "$19" },
        description: "For teams, families, and power users",
        gradient: "from-amber-500 to-orange-500",
        features: [
        { name: "Everything in Voyager", included: true },
        { name: "Team & family sharing", included: true },
        { name: "Collaborative trip editing", included: true },
        { name: "Dedicated support", included: true },
        { name: "API access", included: true },
        { name: "Custom integrations", included: true },
        { name: "Priority AI generation", included: true },
        { name: "Advanced analytics", included: true },
        ],
        cta: "Contact Us",
        href: "/sign-up",
        highlight: false,
    },
    ];

    const FAQ = [
    {
        q: "Can I try it for free?",
        a: "Yes! The Explorer plan is completely free. You get 3 trips per month with basic AI itinerary generation. No credit card required.",
    },
    {
        q: "What happens when my free trips run out?",
        a: "You can upgrade to Voyager for unlimited trips, or wait until the next month when your free trips reset.",
    },
    {
        q: "Can I cancel anytime?",
        a: "Absolutely. There are no long-term contracts. Cancel your subscription anytime and you'll keep access until the end of your billing period.",
    },
    {
        q: "Do you offer student discounts?",
        a: "Yes! Students get 50% off Voyager and Nomad plans. Contact us with your student email to get the discount.",
    },
    {
        q: "What payment methods do you accept?",
        a: "We accept all major credit and debit cards, UPI, and PayPal. All payments are processed securely.",
    },
    ];

    export default function PricingPage() {
    const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <div className="min-h-screen page-bg">
        <Navbar />

        <div className="max-w-6xl mx-auto px-6 pt-32 pb-20 relative z-10">
            {/* Header */}
            <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 tag-indigo">
                <Sparkles className="w-3.5 h-3.5" />
                <span className="text-xs font-medium">Simple Pricing</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-main mb-4">
                Choose Your <span className="text-gradient">Adventure</span>
            </h1>
            <p className="text-lg text-dim max-w-xl mx-auto">
                Start free, upgrade when you need more. No hidden fees, no surprises.
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4 mt-10">
                <span
                className={`text-sm font-medium cursor-pointer transition-colors ${
                    billing === "monthly" ? "text-main" : "text-dim"
                }`}
                onClick={() => setBilling("monthly")}
                >
                Monthly
                </span>
                <button
                onClick={() =>
                    setBilling(billing === "monthly" ? "yearly" : "monthly")
                }
                className="relative w-14 h-7 rounded-full transition-colors"
                style={{
                    background:
                    billing === "yearly"
                        ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                        : "var(--input-border)",
                }}
                >
                <div
                    className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-md transition-all"
                    style={{
                    left: billing === "yearly" ? "calc(100% - 24px)" : "4px",
                    }}
                />
                </button>
                <span
                className={`text-sm font-medium cursor-pointer transition-colors ${
                    billing === "yearly" ? "text-main" : "text-dim"
                }`}
                onClick={() => setBilling("yearly")}
                >
                Yearly
                <span className="ml-1.5 text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                    Save 20%
                </span>
                </span>
            </div>
            </div>

            {/* Pricing Cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-24">
            {PLANS.map((plan) => (
                <div
                key={plan.name}
                className={`relative rounded-3xl p-8 flex flex-col ${
                    plan.highlight
                    ? "ring-2 ring-indigo-500 scale-[1.02]"
                    : ""
                }`}
                style={{
                    background: "var(--bg-card)",
                    border: plan.highlight
                    ? "none"
                    : "1px solid var(--border-color)",
                    boxShadow: plan.highlight
                    ? "0 20px 60px rgba(99,102,241,0.2)"
                    : "var(--card-shadow)",
                }}
                >
                {/* Popular Badge */}
                {plan.highlight && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-xs font-bold tracking-wider uppercase shadow-lg">
                    Most Popular
                    </div>
                )}

                {/* Plan Header */}
                <div className="mb-6">
                    <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center text-white mb-4 shadow-lg`}
                    >
                    <plan.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-main">{plan.name}</h3>
                    <p className="text-sm text-dim mt-1">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-5xl font-bold text-main">
                    {plan.price[billing]}
                    </span>
                    {plan.price[billing] !== "Free" && (
                    <span className="text-dim text-sm">/month</span>
                    )}
                </div>

                {/* Features */}
                <div className="flex-1 space-y-3 mb-8">
                    {plan.features.map((feature) => (
                    <div
                        key={feature.name}
                        className="flex items-center gap-3"
                    >
                        {feature.included ? (
                        <div className="w-5 h-5 rounded-full bg-emerald-500/15 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 text-emerald-500" />
                        </div>
                        ) : (
                        <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ background: "var(--input-bg)" }}>
                            <X className="w-3 h-3 text-dim" />
                        </div>
                        )}
                        <span
                        className={`text-sm ${
                            feature.included ? "text-sub" : "text-dim line-through opacity-50"
                        }`}
                        >
                        {feature.name}
                        </span>
                    </div>
                    ))}
                </div>

                {/* CTA */}
                <Link
                    href={plan.href}
                    className={`block text-center py-3.5 rounded-xl font-semibold text-sm transition-all no-underline ${
                    plan.highlight
                        ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5"
                        : "text-main hover:-translate-y-0.5"
                    }`}
                    style={
                    !plan.highlight
                        ? {
                            background: "var(--input-bg)",
                            border: "1px solid var(--input-border)",
                        }
                        : {}
                    }
                >
                    {plan.cta}
                </Link>
                </div>
            ))}
            </div>

            {/* FAQ Section */}
            <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-main">
                Frequently Asked Questions
                </h2>
                <p className="text-dim mt-3">
                Everything you need to know about our pricing
                </p>
            </div>

            <div className="space-y-3">
                {FAQ.map((faq, i) => (
                <div
                    key={i}
                    className="rounded-2xl overflow-hidden"
                    style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border-color)",
                    boxShadow: "var(--card-shadow)",
                    }}
                >
                    <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left"
                    >
                    <span className="font-semibold text-main text-sm">
                        {faq.q}
                    </span>
                    <span
                        className="text-dim text-lg transition-transform"
                        style={{
                        transform:
                            openFaq === i ? "rotate(45deg)" : "rotate(0deg)",
                        }}
                    >
                        +
                    </span>
                    </button>
                    {openFaq === i && (
                    <div className="px-5 pb-5">
                        <p className="text-sm text-sub leading-relaxed">
                        {faq.a}
                        </p>
                    </div>
                    )}
                </div>
                ))}
            </div>
            </div>
        </div>

        <Footer />
        <BackToTop />
        </div>
    );
    }