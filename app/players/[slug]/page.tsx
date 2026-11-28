export const dynamic = 'force-dynamic'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, MapPin } from 'lucide-react'

const talebPhoto = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-11-28%20at%204.27.08%20PM-H8qOqKfgarsATe7cvQOEXNj5MlkdNj.jpeg'
const aramPhoto = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/aram-HovRu8QAQL2AhRjAxltBqvSjM09Ueu.jpeg'
const players = [
  { name: 'Taleb', position: 'CAM', number: '10', note: 'The architect', goals: 8, assists: 5, image: talebPhoto },
  { name: 'Martin', position: 'CB', number: '2', note: 'Commanding', goals: 0, assists: 1, image: '/players/martin.png' },
  { name: 'Maron', position: 'CB', number: '3', note: 'Last line', goals: 1, assists: 1, image: '/players/maron.png' },
  { name: 'Dara', position: 'CB', number: '4', note: 'The anchor', goals: 1, assists: 0, image: '/players/dara.png' },
  { name: 'Ibrahim Nawzad', position: 'CM', number: '5', note: 'Box to box', goals: 3, assists: 3, image: '/players/ibrahim-nawzad.png' },
  { name: 'Saif', position: 'CM', number: '7', note: 'Engine room', goals: 4, assists: 7, image: '/players/saif.png' },
  { name: 'Mostafa', position: 'CM', number: '8', note: 'Creative force', goals: 5, assists: 4, image: '/players/mostafa.png' },
  { name: 'Ahmad', position: 'ST', number: '9', note: 'The finisher', goals: 11, assists: 2, image: '/players/ahmed.png' },
  { name: 'Aram', position: 'GK', number: '1', note: 'Goalkeeper', goals: 0, assists: 0, image: aramPhoto },
]
export default async function PlayerPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const player = players.find((p) => p.name.toLowerCase().replaceAll(' ', '-') === slug) ?? players[0]; return <main className="min-h-screen bg-[#0a0a09] text-[#f4f0e7]"><header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-7 lg:px-10"><Link href="/" className="flex items-center gap-3 text-xs uppercase tracking-[.2em] text-white/50 transition hover:text-[#d8a84e]"><ArrowLeft className="size-4"/> Back to club</Link><Image src="/atrahasis-crest.png" alt="Atrahasis crest" width={38} height={48} className="h-11 w-auto object-contain"/></header><div className="mx-auto grid min-h-[calc(100vh-100px)] max-w-7xl items-center gap-14 px-5 pb-20 lg:grid-cols-[.7fr_1fr] lg:px-10"><div className="relative flex aspect-[.9] items-end justify-center overflow-hidden bg-[#151512]"><div className="absolute -top-8 right-0 font-display text-[20rem] leading-none text-[#d8a84e]/[.06]">{player.number}</div><img src={player.image} alt={`${player.name} in the Atrahasis kit`} className="absolute inset-0 h-full w-full object-cover object-top opacity-75"/><div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,#0a0a09_100%)]"/><span className="relative z-10 mb-8 font-display text-8xl text-[#d8a84e]/80">{player.number}</span></div><div><p className="eyebrow">Player profile · {player.position}</p><h1 className="hero-title mt-5">{player.name}</h1><p className="mt-5 text-white/50">{player.note} · Akkad, Ankawa, Erbil</p><div className="mt-12 grid grid-cols-2 gap-px border border-white/10 bg-white/10"><div className="bg-[#11110f] p-7"><strong className="font-display text-6xl font-normal text-[#d8a84e]">{player.goals}</strong><p className="mt-2 text-[10px] uppercase tracking-[.2em] text-white/40">Total goals</p></div><div className="bg-[#11110f] p-7"><strong className="font-display text-6xl font-normal text-[#d8a84e]">{player.assists}</strong><p className="mt-2 text-[10px] uppercase tracking-[.2em] text-white/40">Total assists</p></div></div><p className="mt-10 flex items-center gap-2 text-xs uppercase tracking-[.18em] text-white/35"><MapPin className="size-3 text-[#d8a84e]"/> Atrahasis FC · 2026 season</p></div></div></main> }
