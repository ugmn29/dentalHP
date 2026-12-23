"use client";

import { clinic, tel, address } from '@/data/clinic';
import Link from 'next/link';
import { CalendarCheck, Phone } from 'lucide-react';
import { FaInstagram, FaYoutube, FaTiktok } from 'react-icons/fa';
import { ClinicHoursTable } from './ClinicHoursTable';
import { GoogleMapEmbed } from './GoogleMapEmbed';
import { WEB_RESERVATION_URL } from '@/lib/reservation';

// 新デザイン用カラートークン（HomeClientと同期）
const ACCENT_DARK = '#0a8a85';   // Button/CTA bg (white text safe)
const PAGE_BG = '#FAFAF7';
const SURFACE = '#FFFFFF';
const TEXT = '#2C2C2A';
const TEXT_MUTED = '#6B6B68';
const LINE = '#E6E3DC';

const treatmentLinks = [
    { name: "こども矯正", link: "/kidsortho" },
    { name: "0歳からのこども歯科・予防", link: "/oral-education" },
    { name: "セラミック治療", link: "/ceramic" },
    { name: "マウスピース矯正", link: "/mouthpiece" },
    { name: "ワイヤー矯正", link: "/orthodontics" },
    { name: "インプラント", link: "/implant" },
    { name: "ホワイトニング", link: "/whitening" },
    { name: "予防歯科", link: "/preventive" },
    { name: "口臭治療", link: "/general/bad-breath" },
    { name: "むしば治療", link: "/cavity" },
    { name: "精密根管治療", link: "/root-canal" },
];

const aboutLinks = [
    { name: "症例紹介", link: "/case-studies" },
    { name: "ドクター紹介", link: "/doctor" },
    { name: "院内設備", link: "/facilities" },
    { name: "アクセス・診療時間", link: "/access" },
    { name: "料金表", link: "/price" },
    { name: "ブログ・お知らせ", link: "/blog" },
    { name: "採用情報", link: "/recruit" },
];

type FooterProps = {
    closed?: string;
    bookingLabel?: string;
    textOnlyActions?: boolean;
};

export const Footer = ({ closed, bookingLabel = 'ネット予約をする', textOnlyActions = false }: FooterProps) => {
    return (
        <>
            <footer className="font-sans" style={{ background: PAGE_BG, color: TEXT, borderTop: `1px solid ${LINE}` }}>
                {/* ===== Section 1: Access & Schedule ===== */}
                <div className="max-w-6xl mx-auto px-5 pt-20 md:pt-24 pb-16">
                    <div className="text-center mb-12">
                        <p className="text-[11px] tracking-[0.3em] mb-4" style={{ color: ACCENT_DARK }}>ACCESS</p>
                        <h2 className="font-serif text-3xl md:text-4xl font-light" style={{ color: TEXT }}>アクセス・診療時間</h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                        {/* Map + NAP */}
                        <div>
                            <div className="aspect-video rounded-2xl overflow-hidden" style={{ border: `1px solid ${LINE}` }}>
                                <GoogleMapEmbed title="Fデンタルオフィス 豊洲プライムスクエア院 Googleマップ" />
                            </div>
                            <div className="mt-6">
                                <p className="font-serif text-lg mb-2" style={{ color: TEXT }}>{clinic.name}</p>
                                <p className="text-sm leading-[2]" style={{ color: TEXT_MUTED }}>
                                    〒{clinic.postalCode} {address}<br />
                                    {clinic.building}<br />
                                    <span style={{ color: ACCENT_DARK }}>●</span> 豊洲駅 6a出口 徒歩2分
                                </p>
                                <a href={tel} className="inline-flex items-center gap-2 mt-4 text-sm font-medium" style={{ color: ACCENT_DARK }}>
                                    {!textOnlyActions && <Phone size={16} />}
                                    {clinic.phone}
                                </a>
                            </div>
                        </div>

                        {/* Schedule */}
                        <ClinicHoursTable closed={closed} weekendMark={textOnlyActions ? '※' : undefined} />
                    </div>
                </div>

                {/* ===== Section 2: Site Links ===== */}
                <div style={{ borderTop: `1px solid ${LINE}` }}>
                    <div className="max-w-6xl mx-auto px-5 py-14 md:py-16">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14">
                            <div>
                                <p className="text-[11px] tracking-[0.3em] mb-5" style={{ color: ACCENT_DARK }}>TREATMENT</p>
                                <ul className="space-y-3">
                                    {treatmentLinks.map((item) => (
                                        <li key={item.link}>
                                            <Link href={item.link} className="text-sm transition" style={{ color: TEXT_MUTED }} onMouseOver={e => (e.currentTarget.style.color = ACCENT_DARK)} onMouseOut={e => (e.currentTarget.style.color = TEXT_MUTED)}>
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <p className="text-[11px] tracking-[0.3em] mb-5" style={{ color: TEXT_MUTED }}>ABOUT</p>
                                <ul className="space-y-3">
                                    <li>
                                        <Link href="/" className="text-sm transition" style={{ color: TEXT_MUTED }} onMouseOver={e => (e.currentTarget.style.color = ACCENT_DARK)} onMouseOut={e => (e.currentTarget.style.color = TEXT_MUTED)}>ホーム</Link>
                                    </li>
                                    {aboutLinks.map((item) => (
                                        <li key={item.link}>
                                            <Link href={item.link} className="text-sm transition" style={{ color: TEXT_MUTED }} onMouseOver={e => (e.currentTarget.style.color = ACCENT_DARK)} onMouseOut={e => (e.currentTarget.style.color = TEXT_MUTED)}>
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <p className="text-[11px] tracking-[0.3em] mb-5" style={{ color: TEXT_MUTED }}>FOLLOW</p>
                                <div className="flex gap-3 mb-6">
                                    <a href={clinic.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                                        className="w-10 h-10 rounded-full flex items-center justify-center transition" style={{ border: `1px solid ${LINE}`, color: TEXT }}
                                        onMouseOver={e => { e.currentTarget.style.background = ACCENT_DARK; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = ACCENT_DARK; }}
                                        onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = TEXT; e.currentTarget.style.borderColor = LINE; }}>
                                        <FaInstagram size={16} />
                                    </a>
                                    <a href="https://www.youtube.com/@tadanodentist" target="_blank" rel="noopener noreferrer" aria-label="YouTube"
                                        className="w-10 h-10 rounded-full flex items-center justify-center transition" style={{ border: `1px solid ${LINE}`, color: TEXT }}
                                        onMouseOver={e => { e.currentTarget.style.background = ACCENT_DARK; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = ACCENT_DARK; }}
                                        onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = TEXT; e.currentTarget.style.borderColor = LINE; }}>
                                        <FaYoutube size={16} />
                                    </a>
                                    <a href="https://www.tiktok.com/@subtadanodentist" target="_blank" rel="noopener noreferrer" aria-label="TikTok"
                                        className="w-10 h-10 rounded-full flex items-center justify-center transition" style={{ border: `1px solid ${LINE}`, color: TEXT }}
                                        onMouseOver={e => { e.currentTarget.style.background = ACCENT_DARK; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = ACCENT_DARK; }}
                                        onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = TEXT; e.currentTarget.style.borderColor = LINE; }}>
                                        <FaTiktok size={14} />
                                    </a>
                                </div>
                                <p className="text-xs leading-[2]" style={{ color: TEXT_MUTED }}>
                                    最新情報・症例・院内の様子は<br />SNSで発信しています。
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ===== Bottom: Copyright ===== */}
                <div style={{ borderTop: `1px solid ${LINE}` }}>
                    <div className="max-w-6xl mx-auto flex flex-col items-center justify-between gap-3 px-5 py-6 text-center text-xs sm:flex-row" style={{ color: TEXT_MUTED }}>
                        <span>© Fuku Dental Clinic All Rights Reserved.</span>
                        <Link href="/privacy" className="underline underline-offset-4 hover:text-[#0a8a85]">
                            プライバシーポリシー
                        </Link>
                    </div>
                </div>
            </footer>

            {/* ===== Sticky Bottom Tabs (Mobile) ===== */}
            <div
                className="fixed bottom-0 left-0 right-0 z-40 flex md:hidden max-w-full items-center justify-center px-3 pb-[calc(env(safe-area-inset-bottom)+8px)] pt-2 shadow-[0_-8px_24px_rgba(90,77,65,0.10)]"
                style={{ background: `${SURFACE}F2`, borderTop: `1px solid ${LINE}` }}
            >
                <a
                    href={WEB_RESERVATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-[56px] w-full max-w-[520px] items-center justify-center gap-3 rounded-[18px] px-5 text-[16px] font-bold tracking-[0.08em] text-white shadow-[0_8px_0_#066b67] transition active:translate-y-[3px] active:shadow-[0_5px_0_#066b67]"
                    style={{ background: ACCENT_DARK }}
                >
                    {!textOnlyActions && <CalendarCheck size={24} />}
                    <span className="whitespace-nowrap">{bookingLabel}</span>
                </a>
            </div>
        </>
    );
};
