import React from 'react';
import {
    Activity,
    AlertTriangle,
    BarChart3,
    BatteryCharging,
    Boxes,
    Building2,
    Camera,
    CreditCard,
    FileText,
    Gem,
    HeartPulse,
    Laptop,
    Lock,
    MessageCircle,
    Radio,
    ScanFace,
    ShieldCheck,
    ShoppingBag,
    Smartphone,
    Sparkles,
    Sun,
    Zap,
} from 'lucide-react';

export default function ProjectPreview({ system, compact = false }) {
    const type = system.previewType;
    const heightClass = compact ? 'h-48' : 'h-56 sm:h-60';

    const chromeUrl = system.liveUrl
        ? system.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
        : system.githubUrl
          ? system.githubUrl.replace(/^https?:\/\//, '')
          : `local-project/${system.id}`;

    return (
        <div
            className={`relative ${heightClass} w-full overflow-hidden bg-slate-900 text-slate-100 select-none flex flex-col border-b border-slate-200 dark:border-slate-800`}
        >
            {/* Browser Top Chrome */}
            <div className="px-3.5 py-2 bg-slate-950/90 border-b border-slate-800/90 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <div className="px-2.5 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-400 truncate max-w-[70%]">
                    {chromeUrl}
                </div>
                <div className="w-6" />
            </div>

            {/* System-Specific Visual Wireframe */}
            <div className="flex-1 p-3.5 relative overflow-hidden bg-gradient-to-br from-slate-900 via-obsidian-900 to-slate-950">
                {type === 'medai' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300">
                                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                                <span>MedAI GH • Pharmacy ML</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-[9px] font-mono text-emerald-300">
                                Offline SQLite + RF
                            </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Stock Items</div>
                                <div className="text-sm font-bold text-white font-mono">500+</div>
                            </div>
                            <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/30">
                                <div className="text-[9px] text-rose-300">Expiry Alert</div>
                                <div className="text-sm font-bold text-rose-400 font-mono">High Risk</div>
                            </div>
                            <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/30">
                                <div className="text-[9px] text-sky-300">POS Terminal</div>
                                <div className="text-sm font-bold text-sky-300 font-mono">Synced</div>
                            </div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/70 border border-slate-800/90 flex items-end gap-1.5 h-12">
                            {[42, 65, 52, 84, 73, 92, 60, 78].map((h, idx) => (
                                <div
                                    key={idx}
                                    className="flex-1 rounded-t bg-gradient-to-t from-sky-600 to-emerald-400 opacity-85"
                                    style={{ height: `${h}%` }}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {type === 'antenatal' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                                <HeartPulse className="w-3.5 h-3.5 text-rose-400" />
                                <span>ANC / PNC Maternity 360°</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-[9px] font-mono text-sky-300">
                                10 Clinical Tabs
                            </span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                            {['Overview', 'Pregnancy', 'ANC Visits', 'Timeline', 'Delivery', 'Baby', 'PNC'].map((tab, i) => (
                                <span
                                    key={tab}
                                    className={`px-2 py-0.5 rounded text-[9px] font-mono ${
                                        i === 2
                                            ? 'bg-emerald-500 text-white font-bold'
                                            : 'bg-slate-800/90 text-slate-300'
                                    }`}
                                >
                                    {tab}
                                </span>
                            ))}
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 space-y-1">
                                <div className="text-[9px] text-slate-400">Gestational Tracking</div>
                                <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                                    <div className="w-3/4 h-full bg-emerald-400 rounded-full" />
                                </div>
                                <div className="text-[9px] font-mono text-emerald-300">EDD Naegele&apos;s Rule</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 space-y-0.5">
                                <div className="text-[9px] text-slate-400">RBAC Roles</div>
                                <div className="text-[10px] font-semibold text-white">Admin • Midwife • Records</div>
                                <div className="text-[9px] font-mono text-sky-300">MongoDB + JWT</div>
                            </div>
                        </div>
                    </div>
                )}

                {type === 'pharmacy-pos' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Blessing-Wuss Pharmacy &amp; Mart</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-[9px] font-mono text-emerald-300">
                                Session Audit
                            </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-sky-500/40">
                                <div className="text-[9px] text-sky-300">Clickable Card</div>
                                <div className="text-[11px] font-bold text-white">Daily Sales</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Shift Log</div>
                                <div className="text-[11px] font-bold text-emerald-400 font-mono">ID #SES-09</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Receipts</div>
                                <div className="text-[11px] font-bold text-amber-300">Print CSS</div>
                            </div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-300 flex justify-between">
                            <span>Roles: Admin &amp; Pharmacist</span>
                            <span className="text-emerald-400">V2 Verified</span>
                        </div>
                    </div>
                )}

                {type === 'expiry-tracker' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300">
                                <HeartPulse className="w-3.5 h-3.5 text-amber-400" />
                                <span>Medicine Expiry &amp; Intelligence</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-[9px] font-mono text-amber-300">
                                Alert Radar
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/30">
                                <div className="text-[9px] text-rose-300">Expiring Batches</div>
                                <div className="text-xs font-bold text-white">30 / 90 Day Alerts</div>
                            </div>
                            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                                <div className="text-[9px] text-emerald-300">Analytics</div>
                                <div className="text-xs font-bold text-white">Recharts + AntD</div>
                            </div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-400 flex justify-between">
                            <span>Node.js • MongoDB • SW Offline</span>
                            <span className="text-sky-300">Hospital Ready</span>
                        </div>
                    </div>
                )}

                {type === 'youbuy' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300">
                                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                                <span>YouBuy • AI Sentiment Store</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-[9px] font-mono text-sky-300">
                                React 19 + TS
                            </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Sentiment</div>
                                <div className="text-[11px] font-bold text-emerald-400">94% Positive</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Discovery</div>
                                <div className="text-[11px] font-bold text-sky-300">Image Search</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Assistant</div>
                                <div className="text-[11px] font-bold text-amber-300">Price Predict</div>
                            </div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-400 flex justify-between">
                            <span>Express + Sequelize + SQLite3</span>
                            <span className="text-emerald-400">Zod Validated</span>
                        </div>
                    </div>
                )}

                {type === 'kontonkyi' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                                <ShoppingBag className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Kontonkyi Links • Wellness</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-[9px] font-mono text-emerald-300">
                                Paystack + OAuth
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 flex items-center gap-2">
                                <CreditCard className="w-4 h-4 text-sky-400 shrink-0" />
                                <div>
                                    <div className="text-[9px] text-slate-400">Payments</div>
                                    <div className="text-[10px] font-bold text-white">Paystack Checkout</div>
                                </div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Auth &amp; Alerts</div>
                                <div className="text-[10px] font-bold text-emerald-300">Google + SendGrid</div>
                            </div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-400 flex justify-between">
                            <span>React 19 + Tailwind v4 + Mongo</span>
                            <span className="text-sky-300">Cloudinary</span>
                        </div>
                    </div>
                )}

                {type === 'luxe-kumasi' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                                <Gem className="w-3.5 h-3.5 text-amber-400" />
                                <span>Luxe Kumasi • Jewelry POS</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-[9px] font-mono text-amber-300">
                                Electron .exe
                            </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">State</div>
                                <div className="text-[11px] font-bold text-sky-300">Zustand</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Database</div>
                                <div className="text-[11px] font-bold text-emerald-300">Embedded NeDB</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Charts</div>
                                <div className="text-[11px] font-bold text-amber-300">Recharts</div>
                            </div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-400">
                            Portable Windows Desktop &amp; React POS
                        </div>
                    </div>
                )}

                {type === 'bagvault' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300">
                                <ShoppingBag className="w-3.5 h-3.5 text-amber-400" />
                                <span>BagVault GH &amp; Queen&apos;s Palace</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-[9px] font-mono text-sky-300">
                                Next.js + Electron
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-sky-300">BagVault GH</div>
                                <div className="text-[10px] font-bold text-white">Next.js + MongoDB</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-amber-300">Queen&apos;s Palace</div>
                                <div className="text-[10px] font-bold text-white">React + NeDB POS</div>
                            </div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-400 flex justify-between">
                            <span>Chart.js • Express • Cloudinary</span>
                            <span className="text-emerald-400">Desktop .exe</span>
                        </div>
                    </div>
                )}

                {type === 'solcement' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                                <Boxes className="w-3.5 h-3.5 text-amber-400" />
                                <span>SOL CEMENT • Materials ERP</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-[9px] font-mono text-amber-300">
                                React + PDFKit
                            </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Stock SKUs</div>
                                <div className="text-[11px] font-bold text-white">Cement / Rods</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Payments</div>
                                <div className="text-[11px] font-bold text-emerald-400">Credit Ledger</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Invoices</div>
                                <div className="text-[11px] font-bold text-sky-300 flex items-center gap-1">
                                    <FileText className="w-3 h-3" /> PDF
                                </div>
                            </div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 flex items-center justify-between text-[10px] font-mono">
                            <span className="text-slate-400">Routes: /sales • /suppliers • /audits</span>
                            <span className="text-amber-300">JWT Auth</span>
                        </div>
                    </div>
                )}

                {type === 'payg-solar' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                                <Sun className="w-3.5 h-3.5 text-amber-400" />
                                <span>PAYG Solar Energy Platform</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-[9px] font-mono text-emerald-300">
                                Cron + Firmware
                            </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Billing</div>
                                <div className="text-[11px] font-bold text-white">Installments</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Control</div>
                                <div className="text-[11px] font-bold text-emerald-400">Auto-Restore</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Alerts</div>
                                <div className="text-[11px] font-bold text-sky-300">Twilio SMS</div>
                            </div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-400 flex justify-between">
                            <span>React + MUI X-Charts + Mongo</span>
                            <span className="text-amber-300">Puppeteer PDF</span>
                        </div>
                    </div>
                )}

                {type === 'solar-calc' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                                <Sun className="w-3.5 h-3.5 text-amber-400" />
                                <span>Solar &amp; Electrical Estimator</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-[9px] font-mono text-emerald-300">
                                Offline PWA
                            </span>
                        </div>
                        <div className="grid grid-cols-4 gap-1.5">
                            {['1.5 kVA', '3 kVA', '5 kVA', '10 kVA'].map((kit, idx) => (
                                <div
                                    key={kit}
                                    className={`p-1.5 rounded-lg text-center border text-[10px] font-mono font-bold ${
                                        idx === 2
                                            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                                            : 'bg-slate-950/80 border-slate-800 text-slate-300'
                                    }`}
                                >
                                    {kit}
                                </div>
                            ))}
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 flex items-center gap-2">
                                <BatteryCharging className="w-4 h-4 text-emerald-400 shrink-0" />
                                <div>
                                    <div className="text-[9px] text-slate-400">48V / 24V Sizing</div>
                                    <div className="text-[10px] font-bold text-white">Panels &amp; Inverter</div>
                                </div>
                            </div>
                            <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30">
                                <div className="text-[9px] text-amber-300">Quote Builder</div>
                                <div className="text-[10px] font-bold text-white">GH₵ PDF &amp; WhatsApp</div>
                            </div>
                        </div>
                    </div>
                )}

                {type === 'ultimate-joy' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300">
                                <Zap className="w-3.5 h-3.5 text-amber-400" />
                                <span>Ultimate Joy Home • Tamale</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-[9px] font-mono text-sky-300">
                                Site + /admin
                            </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-center">
                                <div className="text-[10px] font-bold text-white">Electrical</div>
                                <div className="text-[9px] text-slate-400">Wiring &amp; Repair</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-center">
                                <div className="text-[10px] font-bold text-amber-300">Solar</div>
                                <div className="text-[9px] text-slate-400">Installations</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-center">
                                <div className="text-[10px] font-bold text-sky-300">Booking</div>
                                <div className="text-[9px] text-slate-400">Date &amp; Slot</div>
                            </div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 flex items-center justify-between text-[10px] font-mono">
                            <span className="text-slate-300">Admin Console: Contacts &amp; CRM</span>
                            <span className="text-emerald-400">CSV / JSON</span>
                        </div>
                    </div>
                )}

                {type === 'livestock' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                                <ShoppingBag className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Ghana Premium Livestock</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-[9px] font-mono text-emerald-300">
                                GH₵ Storefront
                            </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            {[
                                { name: 'Goats', price: '₵300–800' },
                                { name: 'Sheep', price: '₵250–600' },
                                { name: 'Poultry', price: '₵25–150' },
                            ].map((item) => (
                                <div key={item.name} className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                    <div className="text-[10px] font-bold text-white">{item.name}</div>
                                    <div className="text-[10px] font-mono text-emerald-400">{item.price}</div>
                                </div>
                            ))}
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 flex items-center justify-between text-[10px] font-mono">
                            <span className="text-slate-300">MoMo &amp; 16-Region Delivery</span>
                            <span className="text-sky-300">SQLite + JWT</span>
                        </div>
                    </div>
                )}

                {type === 'iot' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                                <span>IoT Edge Privacy Gateway</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-[9px] font-mono text-emerald-300">
                                98.28% Acc
                            </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Latency</div>
                                <div className="text-xs font-bold text-sky-300 font-mono">6.42 ms</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Model Size</div>
                                <div className="text-xs font-bold text-emerald-300 font-mono">27.8 KB</div>
                            </div>
                            <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30">
                                <div className="text-[9px] text-amber-300 flex items-center gap-1">
                                    <AlertTriangle className="w-2.5 h-2.5" /> Monitor
                                </div>
                                <div className="text-xs font-bold text-white font-mono">MQTT Tap</div>
                            </div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 flex items-center justify-between text-[10px] font-mono">
                            <span className="text-slate-300 flex items-center gap-1">
                                <Radio className="w-3 h-3 text-emerald-400" /> Exfiltration &amp; Spoof Guard
                            </span>
                            <Lock className="w-3 h-3 text-sky-400" />
                        </div>
                    </div>
                )}

                {type === 'anpr' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300">
                                <Camera className="w-3.5 h-3.5 text-sky-400" />
                                <span>ANPR Plate &amp; Data Warehouse</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-[9px] font-mono text-sky-300">
                                YOLO + ETL
                            </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Vision</div>
                                <div className="text-[11px] font-bold text-white">YOLO Plates</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Storage</div>
                                <div className="text-[11px] font-bold text-emerald-300">Warehouse DB</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Analytics</div>
                                <div className="text-[11px] font-bold text-amber-300">Data Mining</div>
                            </div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-400">
                            Real-Time Plate Monitor &amp; Statistical Dashboard
                        </div>
                    </div>
                )}

                {type === 'facial' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                                <ScanFace className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Facial Recognition Attendance</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-[9px] font-mono text-emerald-300">
                                OpenCV + GUI
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Detection</div>
                                <div className="text-[11px] font-bold text-white">Live Camera Feed</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Records</div>
                                <div className="text-[11px] font-bold text-sky-300">attendance.db</div>
                            </div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-400 flex justify-between">
                            <span>Python • Tkinter • Auto/Manual Reg</span>
                            <span className="text-emerald-400">Verified</span>
                        </div>
                    </div>
                )}

                {type === 'familyhub' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300">
                                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                                <span>FamilyHub • Heritage Portal</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-[9px] font-mono text-sky-300">
                                Socket.io
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">UI Primitives</div>
                                <div className="text-[11px] font-bold text-white">React + Radix UI</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Messaging</div>
                                <div className="text-[11px] font-bold text-emerald-300">Real-Time Chat</div>
                            </div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-400 flex justify-between">
                            <span>Express • MongoDB • Cloudinary</span>
                            <span className="text-sky-300">JWT RBAC</span>
                        </div>
                    </div>
                )}

                {type === 'ict-resource' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300">
                                <Laptop className="w-3.5 h-3.5 text-sky-400" />
                                <span>School ICT Resource System</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-[9px] font-mono text-sky-300">
                                PHP + MySQL
                            </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Assets</div>
                                <div className="text-[11px] font-bold text-white">Lab Inventory</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Tracking</div>
                                <div className="text-[11px] font-bold text-emerald-300">Allocations</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Status</div>
                                <div className="text-[11px] font-bold text-amber-300">Maintenance</div>
                            </div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-400">
                            JavaScript • Bootstrap • PHP • MySQL
                        </div>
                    </div>
                )}

                {type === 'powerbi' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                                <BarChart3 className="w-3.5 h-3.5 text-amber-400" />
                                <span>Power BI &amp; Pharmacy Analytics</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-[9px] font-mono text-amber-300">
                                DAX + Excel
                            </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Visuals</div>
                                <div className="text-[11px] font-bold text-white">KPI Reports</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Prep</div>
                                <div className="text-[11px] font-bold text-emerald-300">Data Cleaning</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Metrics</div>
                                <div className="text-[11px] font-bold text-sky-300">Profit &amp; Expiry</div>
                            </div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800/90 flex items-end gap-1.5 h-10">
                            {[35, 70, 50, 88, 64, 95, 75].map((h, idx) => (
                                <div
                                    key={idx}
                                    className="flex-1 rounded-t bg-gradient-to-t from-amber-500 to-sky-400 opacity-85"
                                    style={{ height: `${h}%` }}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {type === 'faculty' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300">
                                <Building2 className="w-3.5 h-3.5 text-sky-400" />
                                <span>Faculty of Applied Science</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-[9px] font-mono text-sky-300">
                                7 Pages Live
                            </span>
                        </div>
                        <div className="grid grid-cols-3 gap-1.5">
                            {['Faculty', 'Departments', 'Timetables', 'Registration', 'Payments', 'Content'].map((pg) => (
                                <div
                                    key={pg}
                                    className="px-2 py-1.5 rounded-md bg-slate-950/80 border border-slate-800 text-[10px] font-medium text-slate-200 text-center truncate"
                                >
                                    {pg}
                                </div>
                            ))}
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-400">
                            KsTU Faculty Website Development
                        </div>
                    </div>
                )}

                {type === 'hr-ui' && (
                    <div className="h-full flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300">
                                <Smartphone className="w-3.5 h-3.5 text-sky-400" />
                                <span>HR Hub Mobile UI/UX</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-[9px] font-mono text-sky-300">
                                Figma System
                            </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Flows</div>
                                <div className="text-[11px] font-bold text-white">Duty Roster</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Requests</div>
                                <div className="text-[11px] font-bold text-emerald-300">Leave Mgmt</div>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                <div className="text-[9px] text-slate-400">Finance</div>
                                <div className="text-[11px] font-bold text-amber-300">Payroll UI</div>
                            </div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-400">
                            Design System • Wireframes • User Personas
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
