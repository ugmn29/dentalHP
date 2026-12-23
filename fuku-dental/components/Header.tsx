"use client";

import { clinic, tel } from '@/data/clinic';
import React, { useState } from 'react';
import Link from 'next/link';
import { Phone, Calendar, Menu, X, ChevronRight, ChevronUp, ChevronDown } from 'lucide-react';
import { WEB_RESERVATION_URL } from '@/lib/reservation';
import { OrthodonticsLinks } from './OrthodonticsGuide';

const primaryNavLinks = [
    { name: "診療メニュー", href: "/#treatment-menu" },
    { name: "症例紹介", href: "/case-studies" },
    { name: "ドクター紹介", href: "/doctor" },
    { name: "料金表", href: "/price" },
    { name: "アクセス", href: "/access" },
];

export const Header = ({ textOnlyActions = false }: { textOnlyActions?: boolean }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isMobileTreatmentOpen, setIsMobileTreatmentOpen] = useState(false);
    const [isMobileConcernsOpen, setIsMobileConcernsOpen] = useState(false);
    const menuFontStyle: React.CSSProperties = {
        fontFamily: 'var(--font-shippori-mincho), var(--font-noto-serif-jp), "Shippori Mincho", "Noto Serif JP", "Hiragino Mincho ProN", "Yu Mincho", "YuMincho", serif',
    };

    const treatmentMenuItems = [
        { name: "こども矯正", cat: "kids", link: "/kidsortho" },
        { name: "0歳からのこども歯科・予防", cat: "kids", link: "/oral-education" },
        { name: "セラミック治療", cat: "aesthetic", link: "/ceramic" },
        { name: "マウスピース矯正", cat: "ortho", link: "/mouthpiece" },
        { name: "ワイヤー矯正", cat: "ortho", link: "/orthodontics" },
        { name: "インプラント", cat: "general", link: "/implant" },
        { name: "ホワイトニング", cat: "aesthetic", link: "/whitening" },
        { name: "予防歯科", cat: "general", link: "/preventive" },
        { name: "口臭治療", cat: "general", link: "/general/bad-breath" },
        { name: "むしば治療", cat: "general", link: "/cavity" },
        { name: "精密根管治療", cat: "general", link: "/root-canal" },
        // 一旦非表示（復活時はコメント解除）
        // { name: "歯周病治療", cat: "general", link: "/periodontal" },
        // { name: "親知らず抜歯", cat: "surgery", link: "/wisdom" },
    ];

    const concernsItems = [
        { name: "歯が折れた", cat: "concerns", link: "/concerns/trauma" },
        { name: "歯ぎしり・食いしばりが気になる", cat: "concerns", link: "/concerns/bruxism" },
        { name: "顎が痛い", cat: "concerns", link: "/concerns/tmj" },
    ];

    const getCategoryDotColor = (cat: string) => {
        switch (cat) {
            case 'kids': return 'bg-[#395b45]';
            case 'aesthetic': return 'bg-[#C5A572]';
            case 'ortho': return 'bg-[#395b45]';
            case 'concerns': return 'bg-[#E89B4D]';
            default: return 'bg-gray-400';
        }
    }

    return (
        <>
            <header className="bg-white/95 backdrop-blur-sm shadow-sm z-40 border-b border-[#E8E0D4] w-full overflow-x-hidden">
                <div className="container mx-auto px-3 sm:px-4 py-2 md:py-3 flex items-center gap-6 max-w-full">
                    {/* Logo Area */}
                    <div className="flex min-w-0 flex-1 items-center gap-2 md:gap-3">
                        <Link href="/" className="flex min-w-0 flex-1 items-center gap-2 md:gap-3">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full overflow-hidden shadow-md border-2 border-white cursor-pointer flex-shrink-0">
                                <img src="/icon.png" alt="Fデンタルオフィス 豊洲プライムスクエア院 ロゴ" loading="eager" decoding="async" fetchPriority="high" className="w-full h-full object-cover" />
                            </div>
                            <div className="min-w-0 flex-1 pr-12 lg:pr-0">
                                <p className="text-[10px] md:text-xs text-[#8D8070] font-bold leading-none mb-0.5">豊洲の歯科・歯医者</p>
                                <div className="max-w-[calc(100vw-7.5rem)] truncate whitespace-nowrap text-[11px] sm:text-sm md:max-w-none md:text-lg font-bold text-[#5A4D41] leading-tight tracking-wide" style={{ fontFamily: 'Georgia, "Yu Mincho", "Hiragino Mincho ProN", serif' }}>
                                    Fデンタルオフィス 豊洲プライムスクエア院
                                </div>
                            </div>
                        </Link>
                    </div>

                    <nav className="hidden xl:flex items-center gap-5 pr-16" aria-label="主要ページ">
                        {primaryNavLinks.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="whitespace-nowrap text-[13px] font-bold tracking-[0.08em] text-[#5A4D41] transition-colors hover:text-[#0a8a85]"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>
                </div>
            </header>

            {/* Mobile Menu Button (Fixed) */}
            <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="メニュー"
                aria-expanded={isMenuOpen}
                className="fixed top-2 right-2 md:right-6 z-[60] p-2 text-[#5A4D41] bg-white/95 backdrop-blur-sm rounded-full shadow-md border border-[#E8E0D4]"
            >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Mobile Nav Drawer (Moved outside header to avoid clipping) */}
            {isMenuOpen && (
                <div className="hamburger-mincho-menu bg-white/95 backdrop-blur-md px-4 py-6 space-y-4 shadow-xl fixed top-0 left-0 md:left-auto right-0 w-full md:max-w-md h-screen z-50 animate-fade-in-down overflow-y-auto pt-20" style={menuFontStyle}>
                    <Link href="/" className="flex items-center justify-between py-3 border-b border-dashed border-gray-200 font-bold text-[#5A4D41]">ホーム <ChevronRight size={16} className="text-gray-300" /></Link>

                    <OrthodonticsLinks compact onSelect={() => setIsMenuOpen(false)} />

                    <div className="py-2">
                        <p className="text-xs font-bold text-gray-400 mb-2">専門サイト</p>
                        <Link href="/kidsortho" className="flex items-center gap-3 py-3 px-4 bg-[#F6F2EA] rounded-xl text-[#395b45] font-bold border border-[#D8CDBD] shadow-sm mb-2">
                            こども矯正サイト
                            <ChevronRight size={18} className="ml-auto" />
                        </Link>
                        <Link href="/ceramic" className="flex items-center gap-3 py-3 px-4 bg-[#F8F3E8] rounded-xl text-[#8D6F2F] font-bold border border-[#DCCB9E] shadow-sm">
                            審美歯科サイト
                            <ChevronRight size={18} className="ml-auto" />
                        </Link>
                    </div>

                    {/* --- 診療メニュー（開閉式） --- */}
                    <div className="py-2 border-t border-dashed border-gray-200">
                        <button
                            onClick={() => setIsMobileTreatmentOpen(!isMobileTreatmentOpen)}
                            aria-expanded={isMobileTreatmentOpen}
                            className="w-full flex items-center justify-between py-2 font-bold text-[#5A4D41] cursor-pointer select-none"
                        >
                            <div className="flex items-center gap-2">
                                <span className="w-1 h-4 bg-[#395b45] rounded-full"></span>
                                診療メニュー一覧
                            </div>
                            {isMobileTreatmentOpen ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
                        </button>

                        <div className={`grid grid-cols-2 gap-2 mt-2 overflow-hidden transition-all duration-300 ${isMobileTreatmentOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                            {treatmentMenuItems.map((item, i) => (
                                <Link key={i} href={item.link} className="flex items-center gap-2 p-2.5 bg-[#FDFBF7] hover:bg-[#F6F2EA] rounded-lg border border-[#E8E0D4] text-xs font-bold text-[#5A4D41] transition-colors">
                                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${getCategoryDotColor(item.cat)}`}></span>
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* --- お悩み相談（開閉式） --- */}
                    <div className="py-2 border-t border-dashed border-gray-200">
                        <button
                            onClick={() => setIsMobileConcernsOpen(!isMobileConcernsOpen)}
                            aria-expanded={isMobileConcernsOpen}
                            className="w-full flex items-center justify-between py-2 font-bold text-[#5A4D41] cursor-pointer select-none"
                        >
                            <div className="flex items-center gap-2">
                                <span className="w-1 h-4 bg-[#E89B4D] rounded-full"></span>
                                お悩み相談
                            </div>
                            {isMobileConcernsOpen ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
                        </button>

                        <div className={`grid grid-cols-1 gap-2 mt-2 overflow-hidden transition-all duration-300 ${isMobileConcernsOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                            {concernsItems.map((item, i) => (
                                <Link key={i} href={item.link} className="flex items-center gap-2 p-2.5 bg-[#FFF4E6] hover:bg-[#FFE9CC] rounded-lg border border-[#FFE0B2] text-xs font-bold text-[#E89B4D] transition-colors">
                                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${getCategoryDotColor(item.cat)}`}></span>
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <Link href="/case-studies" className="flex items-center justify-between py-3 border-b border-dashed border-gray-200 font-bold text-[#5A4D41]">症例紹介 <ChevronRight size={16} className="text-gray-300" /></Link>
                    <Link href="/doctor" className="flex items-center justify-between py-3 border-b border-dashed border-gray-200 font-bold text-[#5A4D41]">ドクター紹介 <ChevronRight size={16} className="text-gray-300" /></Link>
                    <Link href="/price" className="flex items-center justify-between py-3 border-b border-dashed border-gray-200 font-bold text-[#5A4D41]">料金表 <ChevronRight size={16} className="text-gray-300" /></Link>
                    <Link href="/blog" className="flex items-center justify-between py-3 border-b border-dashed border-gray-200 font-bold text-[#5A4D41]">ブログ・お知らせ <ChevronRight size={16} className="text-gray-300" /></Link>
                    <Link href="/facilities" className="flex items-center justify-between py-3 border-b border-dashed border-gray-200 font-bold text-[#5A4D41]">院内設備 <ChevronRight size={16} className="text-gray-300" /></Link>
                    <Link href="/recruit" className="flex items-center justify-between py-3 border-b border-dashed border-gray-200 font-bold text-[#5A4D41]">採用情報 <ChevronRight size={16} className="text-gray-300" /></Link>
                    <Link href="/access" className="flex items-center justify-between py-3 border-b border-dashed border-gray-200 font-bold text-[#5A4D41]">アクセス・診療時間 <ChevronRight size={16} className="text-gray-300" /></Link>

                    <div className="pt-4 space-y-3 pb-20">
                        <a
                            href={WEB_RESERVATION_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full bg-[#395b45] text-white py-4 rounded-full font-bold shadow-[0_4px_0_#2d4835] active:shadow-none active:translate-y-[4px] transition-all flex justify-center items-center gap-2 text-lg"
                        >
                            {!textOnlyActions && <Calendar size={22} />}ネット予約をする
                        </a>
                        <a href={tel} className="w-full bg-white border-2 border-[#395b45] text-[#395b45] py-4 rounded-full font-bold shadow-sm flex justify-center items-center gap-2 text-lg">
                            {!textOnlyActions && <Phone size={22} />}{clinic.phone}
                        </a>
                    </div>
                </div>
            )}
        </>
    );
};
