import { useMemo, useState } from "react"
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback"
import durga from "@/imports/1.durga_ma_mural.png"
import babuBackground from "@/imports/Gemini_Generated_Image_8w6m988w6m988w6m.png"
import galleryReplacement from "@/imports/589408670029622553.jpg"
import heritage from "@/imports/2.psotermural_with_horah_bridge_and_tram.png"
import taxi from "@/imports/3._a_taxi_mural_for_end_of_the_page.png"
import board from "@/imports/4.Interface_at_the_detective_board.png"
import plannerBoard from "@/imports/Gemini_Generated_Image_nkns00nkns00nkns.png"
import reference from "@/imports/PUJA50REFERENCE.png"
import photo1 from "@/imports/example1.png"
import photo2 from "@/imports/example2.png"
import photo3 from "@/imports/example3.jpg"

type Theme = "light" | "dark" | "babu"
type Tab = "home" | "gallery" | "planning"
const pandals = [
  ["01", "Sreebhumi Sporting Club", "Lake Town", "4.9"],
  ["02", "Ekdalia Evergreen Club", "Ekdalia", "4.8"],
  ["03", "Santosh Mitra Square", "Bowbazar", "4.8"],
  ["04", "College Square", "College Street", "4.7"],
  ["05", "Bagbazar Sarbojanin", "Bagbazar", "4.7"],
]
const photos = [
  {
    src: photo1,
    name: "Sreebhumi Sporting Club",
    area: "LAKE TOWN",
    by: "Riya Mukherjee",
  },
  { src: photo2, name: "Ekdalia Evergreen", area: "EKDALIA", by: "Anik Das" },
  {
    src: photo3,
    name: "College Square",
    area: "CENTRAL KOLKATA",
    by: "Madhura Sen",
  },
  {
    src: durga,
    name: "A Night of Pujo",
    area: "SOUTH KOLKATA",
    by: "Arindam Basu",
  },
  {
    src: galleryReplacement,
    name: "Howrah at Dusk",
    area: "NORTH KOLKATA",
    by: "Mili Roy",
  },
]

function Seal({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`grid place-items-center rounded-full border-2 border-current ${
        compact ? "size-8 text-sm sm:size-9 sm:text-base" : "size-11 text-xl"
      }`}
    >
      ✹
    </div>
  )
}
function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex items-center ${compact ? "gap-2" : "gap-3"}`}>
      <Seal compact={compact} />
      <div>
        <div
          className={`font-serif leading-none tracking-tight ${
            compact ? "text-xl sm:text-2xl" : "text-2xl"
          }`}
        >
          PUJO<span className="text-[var(--red)]">/50</span>
        </div>
        <div
          className={`mt-0.5 font-semibold ${
            compact
              ? "hidden text-xs tracking-[.1em] sm:block"
              : "mt-2 text-xs tracking-[.13em]"
          }`}
        >
          KOLKATA DURGA PUJA EXPLORER
        </div>
      </div>
    </div>
  )
}

function Login({ enter }: { enter: () => void }) {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#41150b]">
      <ImageWithFallback
        src={durga}
        alt="Durga mural"
        className="absolute inset-0 size-full object-cover opacity-65"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent,rgba(24,8,3,.65))]" />
      <section className="relative w-[min(91vw,430px)] rounded-[28px] border border-white/35 bg-[#32140db3] p-8 text-[#fff7e7] shadow-2xl backdrop-blur-xl">
        <Brand />
        <div className="mt-10">
          <p className="text-sm uppercase tracking-[.23em] text-[#f6cb78]">
            Welcome back, Pujo Explorer.
          </p>
          <h1 className="mt-2 font-serif text-4xl leading-tight">
            Your next pandal adventure starts here.
          </h1>
        </div>
        <form
          className="mt-8 space-y-4"
          onSubmit={(e) => {
            e.preventDefault()
            enter()
          }}
        >
          <input
            required
            aria-label="Email or username"
            placeholder="Email / Username"
            className="w-full rounded-xl border border-white/60 bg-[#24100be6] px-4 py-3 text-white outline-none placeholder:text-white/80 focus:border-[#f6cb78]"
          />
          <input
            required
            type="password"
            aria-label="Password"
            placeholder="Password"
            className="w-full rounded-xl border border-white/60 bg-[#24100be6] px-4 py-3 text-white outline-none placeholder:text-white/80 focus:border-[#f6cb78]"
          />
          <button className="w-full rounded-xl bg-[#c94b32] px-6 py-4 text-sm font-bold tracking-wider transition hover:bg-[#e35c3f]">
            ENTER PUJO →
          </button>
        </form>
        <button
          onClick={enter}
          className="mt-4 w-full rounded-xl border border-white/60 px-6 py-4 text-xs font-bold tracking-widest hover:bg-white/10"
        >
          CONTINUE AS GUEST
        </button>
        <p className="mt-6 text-center text-xs text-white/70">
          Don&apos;t have an account?{" "}
          <button className="text-[#f6cb78] underline">Create one</button>
        </p>
      </section>
    </main>
  )
}

const boardPins = [
  {
    id: "sreebhumi",
    name: "Sreebhumi Sporting Club",
    zone: "LAKE TOWN",
    x: 78,
    y: 18,
    visited: true,
    photo: photo1,
    date: "October 20, 2026",
  },
  {
    id: "ekdalia",
    name: "Ekdalia Evergreen Club",
    zone: "SOUTH KOLKATA",
    x: 38,
    y: 76,
    visited: true,
    photo: photo2,
    date: "October 22, 2026",
  },
  {
    id: "santosh",
    name: "Santosh Mitra Square",
    zone: "CENTRAL KOLKATA",
    x: 48,
    y: 46,
    visited: true,
    photo: photo3,
    date: "October 23, 2026",
  },
  {
    id: "college",
    name: "College Square",
    zone: "CENTRAL KOLKATA",
    x: 36,
    y: 37,
    visited: true,
    photo: photo3,
    date: "October 24, 2026",
  },
  {
    id: "bagbazar",
    name: "Bagbazar Sarbojanin",
    zone: "NORTH KOLKATA",
    x: 26,
    y: 22,
    visited: true,
    photo: photo1,
    date: "October 25, 2026",
  },
  {
    id: "newalipore",
    name: "Suruchi Sangha",
    zone: "NEW ALIPORE",
    x: 19,
    y: 81,
    visited: false,
    photo: photo2,
    date: "",
  },
  {
    id: "saltlake",
    name: "FD Block",
    zone: "EAST KOLKATA",
    x: 83,
    y: 48,
    visited: false,
    photo: photo1,
    date: "",
  },
]
function DetectiveBoard() {
  const [filter, setFilter] = useState("ALL")
  const [chosen, setChosen] = useState<typeof boardPins[0] | null>(boardPins[3])
  const [full, setFull] = useState(false)
  const [badge, setBadge] = useState<string | null>(null)
  const visible = boardPins.filter(
    (p) =>
      filter === "ALL" ||
      (filter === "VISITED"
        ? p.visited
        : filter === "UNVISITED"
          ? !p.visited
          : p.visited),
  )
  return (
      <section className="mx-auto max-w-7xl px-6 py-12 md:px-8">
      <div className="mb-6">
        <span className="inline-block bg-[#a53e28] px-4 py-2 text-xs font-bold tracking-wider text-white">
          CASE FILE · 2026 PUJA CIRCUIT
        </span>
        <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
          The Pujo Detective Board 🕵
        </h2>
        <p className="mt-2 max-w-xl text-sm text-[var(--muted)]">
          Follow the evidence trail across Kolkata, one pandal at a time.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.95fr_1fr]">
        <aside className="order-first rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6 lg:order-last">
          <p className="font-mono text-xs font-bold tracking-[.18em] text-[var(--red)]">
            YOUR 2026 CASE FILE
          </p>
          <h3 className="mt-1 font-serif text-3xl">Pujo Detective</h3>
          <div className="mt-6 flex items-center gap-6">
            <div
              className="grid size-24 place-items-center rounded-full"
              style={{
                background: "conic-gradient(var(--green) 24%, var(--line) 0)",
              }}
            >
              <div className="grid size-19 place-items-center rounded-full bg-[var(--panel)] text-center">
                <b className="font-serif text-2xl">24%</b>
                <span className="text-xs">12 / 50</span>
              </div>
            </div>
            <div>
              <b className="text-2xl">12 / 50</b>
              <p className="text-xs text-[var(--muted)]">PANDALS VISITED</p>
              <div className="mt-2 h-1.5 w-28 overflow-hidden rounded bg-[var(--line)]">
                <div className="h-full w-[24%] bg-[var(--green)]" />
              </div>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-2 text-center">
            {[
              ["12", "TOP 50"],
              ["47", "PHOTOS"],
              ["7", "AREAS"],
              ["5,430", "POINTS"],
              ["3", "BADGES"],
              ["#27", "RANK"],
            ].map((s) => (
              <div key={s[1]} className="rounded-lg bg-[var(--paper)] p-2">
                <b>{s[0]}</b>
                <p className="text-xs text-[var(--muted)]">{s[1]}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 border-t border-[var(--line)] pt-4">
            <p className="font-mono text-xs font-bold tracking-widest text-[var(--red)]">
              RECENT CLUES
            </p>
            {boardPins
              .filter((p) => p.visited)
              .slice(2, 5)
              .reverse()
              .map((p) => (
                <button
                  key={p.id}
                  onClick={() => setChosen(p)}
                  className="flex w-full items-center justify-between border-b border-[var(--line)] py-2 text-left text-xs hover:text-[var(--red)]"
                >
                  <span>✓ &nbsp;{p.name}</span>
                  <span>
                    {p.date.split(",")[0].replace("October ", "Oct ")}
                  </span>
                </button>
              ))}
          </div>
          <div className="mt-6">
            <p className="font-mono text-xs font-bold tracking-widest text-[var(--red)]">
              BADGES EARNED
            </p>
            <div className="mt-2 flex gap-2">
              {[
                ["◉", "FIRST CLUE"],
                ["✦", "NORTH KOLKATA"],
                ["☾", "NIGHT EXPLORER"],
              ].map((b) => (
                <button
                  title={b[1]}
                  key={b[1]}
                  onClick={() => setBadge(b[1])}
                  className="grid size-12 place-items-center rounded-full border border-[var(--gold)] bg-[#f7e6ae] text-lg text-black"
                >
                  {b[0]}
                </button>
              ))}
            </div>
          </div>
        </aside>
        <div className="min-w-0 overflow-x-auto rounded-2xl border border-[#8f795b] bg-[#b99d72] p-4 shadow-xl">
          <div className="relative h-[560px] min-w-[680px] overflow-hidden rounded-xl border border-[#513321] bg-[#75492e] before:absolute before:inset-0 before:bg-[radial-gradient(rgba(255,224,166,.20)_1px,transparent_1px)] before:bg-[size:11px_11px]">
            <div className="absolute left-[18%] top-[22%] h-px w-[29%] rotate-[20deg] bg-[#c94236] shadow-[0_0_8px_#ffbf70]" />
            <div className="absolute left-[43%] top-[41%] h-px w-[27%] -rotate-[29deg] bg-[#e6a32a] shadow-[0_0_8px_#ffcf69]" />
            <div className="absolute left-[23%] top-[65%] h-px w-[28%] -rotate-[22deg] bg-[#c94236] shadow-[0_0_8px_#ffbf70]" />
            <div className="absolute left-6 top-6 rounded-sm border border-[#f4c56f]/60 bg-[#431f19] px-3 py-2 font-mono text-[10px] font-bold tracking-[.18em] text-[#ffe2a8] shadow-lg">
              PUJO HOPPING · CASE 12/50
            </div>
            <div className="absolute right-7 top-7 w-40 -rotate-2 border border-[#bb8e43] bg-[#f1d68d] p-3 text-[#402819] shadow-[5px_6px_0_rgba(45,24,13,.28)]">
              <p className="font-mono text-[10px] font-bold tracking-wider">TONIGHT'S CLUE</p>
              <p className="mt-1 font-serif text-sm leading-tight">Follow the dhak. Save room for bhog.</p>
            </div>
            {visible.slice(0, 5).map((p, i) => {
              const positions = [
                "left-[7%] top-[17%] -rotate-3", "left-[39%] top-[13%] rotate-2", "right-[8%] top-[44%] rotate-3", "left-[26%] bottom-[8%] -rotate-2", "left-[52%] bottom-[12%] rotate-1",
              ]
              return (
                <button
                  key={p.id}
                  onClick={() => setChosen(p)}
                  aria-pressed={chosen?.id === p.id}
                  className={`group absolute z-10 w-36 bg-[#f8edce] p-2 text-left text-[#302016] shadow-[7px_9px_0_rgba(45,24,13,.30)] transition duration-200 hover:-translate-y-1 hover:shadow-[9px_12px_0_rgba(45,24,13,.30)] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#f4c56f] ${positions[i]} ${chosen?.id === p.id ? "ring-4 ring-[#e6a32a]" : ""}`}
                >
                  <span className="absolute -left-1.5 -top-1.5 grid size-4 place-items-center rounded-full border border-white/70 bg-[#a83227] text-[9px] text-[#ffe8bd] shadow">✦</span>
                  <ImageWithFallback src={p.photo} alt={p.name} className="h-20 w-full border border-[#c7ab76] object-cover sepia-[.18]" />
                  <span className="mt-2 block font-mono text-[9px] font-bold tracking-[.12em] text-[#9e3528]">{String(i + 1).padStart(2, "0")} · {p.visited ? "MEMORY SAVED" : "NEXT LEAD"}</span>
                  <span className="mt-1 block font-serif text-sm leading-[1.05]">{p.name}</span>
                  <span className="mt-1 block text-[10px] text-[#72523b]">{p.zone} · ★ 4.8</span>
                </button>
              )
            })}
            <div className="absolute bottom-5 left-7 flex items-center gap-2 rounded-full border border-[#f4c56f]/50 bg-[#431f19]/90 px-3 py-2 text-xs text-[#ffe2a8] shadow-lg">
              <span className="grid size-5 place-items-center rounded-full bg-[#c94236] text-[11px]">⌁</span>
              Tap a memory to open its case note
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {["ALL", "VISITED", "UNVISITED", "TOP 50"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full border px-4 py-2 text-xs font-bold ${
              filter === f
                ? "border-[var(--red)] bg-[var(--red)] text-white"
                : "border-[var(--line)]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      {chosen && (
        <div className="mt-4 flex flex-wrap items-center gap-4 rounded-xl border border-[var(--line)] bg-[var(--panel)] p-4">
          <div className="min-w-[180px] flex-1">
            <b className="font-serif text-lg">{chosen.name}</b>
            <p className="text-xs text-[var(--muted)]">
              {chosen.zone} · ★ 4.8 ·{" "}
              {chosen.visited
                ? `✓ VISITED · ${chosen.date} · 4 / 4 photos · +250 points`
                : "NOT VISITED — Follow this clue next."}
            </p>
          </div>
          {chosen.visited && (
            <button
              onClick={() => setFull(true)}
              className="rounded-lg bg-[var(--red)] px-4 py-2 text-xs font-bold text-white"
            >
              VIEW PANDAL
            </button>
          )}
        </div>
      )}
      {full && chosen && (
        <Modal close={() => setFull(false)}>
          <ImageWithFallback
            src={chosen.photo}
            alt={chosen.name}
            className="h-56 w-full rounded-xl object-cover"
          />
          <h2 className="mt-4 font-serif text-3xl">{chosen.name}</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            {chosen.zone} · ★ 4.8
          </p>
          <div className="mt-4 rounded-xl bg-[var(--paper)] p-4 text-sm">
            ✓ VISITED · {chosen.date}
            <br />
            Photos uploaded: 4 / 4 · Points earned: +250
          </div>
        </Modal>
      )}
      {badge && (
        <Modal close={() => setBadge(null)}>
          <p className="font-mono text-xs text-[var(--red)]">BADGE UNLOCKED</p>
          <h2 className="mt-2 font-serif text-3xl">{badge}</h2>
          <p className="mt-3 text-[var(--muted)]">
            A permanent mark in your 2026 Pujo case file.
          </p>
        </Modal>
      )}
    </section>
  )
}

function Home({ theme }: { theme: Theme }) {
  const [selectedPandal, setSelectedPandal] = useState<(typeof pandals)[number] | null>(null)
  const isBabu = theme === "babu"
  const isLight = theme === "light"

  return (
    <>
      <section
        className={`relative isolate flex h-screen items-center overflow-hidden border-b border-[var(--line)] px-6 pb-12 pt-24 md:px-10 ${
          isBabu
            ? "bg-[#5d2118] text-[#1c1917]"
            : isLight
              ? "bg-[#f7f2e8] text-[#1c1917]"
              : "bg-[#211c1a] text-[#fdfefe]"
        }`}
      >
        {isBabu ? (
          <>
            <div
              className="absolute inset-0 -z-10 bg-cover bg-[position:center_44%] bg-no-repeat before:absolute before:inset-0 before:bg-[linear-gradient(115deg,rgba(72,20,13,0.44),rgba(255,226,177,0.12)_50%,rgba(41,15,11,0.48))] before:backdrop-blur-[5px] after:absolute after:inset-0 after:bg-white/[0.036] after:shadow-[inset_0_1px_0_rgba(255,255,255,0.176),0_24px_80px_rgba(40,12,8,0.22)] after:backdrop-blur-sm"
              style={{
                backgroundImage: `url(${galleryReplacement})`,
              }}
            />
          </>
        ) : (
          <div
            className={`absolute inset-0 -z-10 ${
              isLight
                ? "bg-[radial-gradient(circle_at_76%_38%,rgba(192,57,43,.16),transparent_25%),linear-gradient(120deg,#f7f2e8_0%,#fffdf7_55%,#eadcc4_100%)]"
                : "bg-[radial-gradient(circle_at_76%_38%,rgba(192,57,43,.22),transparent_24%),linear-gradient(120deg,#211c1a_0%,#263642_100%)]"
            }`}
          />
        )}
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1.7fr)_minmax(320px,.85fr)]">
          <div className="max-w-2xl">
            <p className={`text-sm font-semibold tracking-wide ${isLight || isBabu ? "text-[#5d2118]" : "text-[#f5ca61]"}`}>
              Nomoskar, Pujo Premi! ✨
            </p>
            <h1 className={`mt-4 max-w-none font-serif text-[clamp(3.5rem,5vw,5rem)] font-bold leading-[.92] tracking-[-.04em] ${isBabu ? "text-[#263642]" : ""}`}>
              Experience Kolkata.
              <br />
              Live the Pujo.
            </h1>
            <p className={`mt-8 max-w-xl text-base leading-8 ${isBabu ? "text-white" : isLight ? "text-[#332821]" : "text-white/90"}`}>
              Discover the city&apos;s most iconic Durga Puja pandals, track
              your visits, share your moments and become the ultimate Pujo
              Explorer.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button className={`min-h-14 rounded-xl px-8 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110 ${isBabu ? "bg-[#263642]" : "bg-[var(--red)]"}`}>
                START EXPLORING
              </button>
              <button className={`rounded-xl px-6 py-4 text-sm font-semibold transition ${isBabu ? "border border-[#263642] bg-[#fdfefe]/35 text-[#263642] hover:bg-[#fdfefe]/55" : isLight ? "border border-[#1c1917] text-[#1c1917] hover:bg-[#1c1917]/10" : "border border-white/60 text-white/95 hover:bg-white/10"}`}>
                ◉ &nbsp; HOW IT WORKS
              </button>
            </div>
          </div>
          <TopFive onSelect={setSelectedPandal} theme={theme} />
        </div>
      </section>
      {selectedPandal && (
        <Modal close={() => setSelectedPandal(null)}>
          <ImageWithFallback
            src={selectedPandal[0] === "01" ? photo1 : selectedPandal[0] === "02" ? photo2 : photo3}
            alt={selectedPandal[1]}
            className="h-56 w-full rounded-xl object-cover"
          />
          <h2 className="mt-4 font-serif text-3xl">{selectedPandal[1]}</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            {selectedPandal[2]} · ★ {selectedPandal[3]}
          </p>
        </Modal>
      )}
      <DetectiveBoard />
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-10 lg:grid-cols-[1.22fr_.78fr]">
        <div>
          <SectionTitle eyebrow="CITY PROGRESS" title="Your Kolkata, marked." />
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              ["North Kolkata", 8],
              ["Central Kolkata", 6],
              ["South Kolkata", 11],
              ["Lake Town", 4],
              ["New Alipore", 5],
              ["Salt Lake", 0],
            ].map(([a, n], i) => (
              <div
                key={String(a)}
                className={`rounded-2xl border p-4 ${
                  i === 5
                    ? "border-dashed border-[var(--line)]"
                    : "border-[var(--line)] bg-[var(--panel)]"
                }`}
              >
                <div className="flex justify-between text-sm font-semibold">
                  <span>{a}</span>
                  <span className="text-[var(--red)]">{n}</span>
                </div>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#e6dccb]">
                  <div
                    className="h-full bg-[#145a32]"
                    style={{ width: `${Number(n) * 8}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-[var(--muted)]">
                  {n ? `${n} visited` : "Next discovery"}
                </p>
              </div>
            ))}
          </div>
        </div>
        <Leaderboard />
      </section>
      <section className="mx-auto max-w-7xl px-6 py-12">
        <SectionTitle eyebrow="PUJO JOURNEY" title="How Pujo/50 works" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [
              "◉",
              "Visit & Capture",
              "Visit a pandal and capture 3–4 beautiful moments.",
            ],
            [
              "↑",
              "Upload & Verify",
              "Upload your photos and help authenticate Pujo Explorers.",
            ],
            [
              "✦",
              "Earn & Collect",
              "Earn points, badges and climb the leaderboard.",
            ],
            [
              "♕",
              "Become Legend",
              "Visit the Top 50 pandals and become a Pujo Legend!",
            ],
          ].map((x) => (
            <div
              key={x[1]}
              className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6"
            >
              <b className="text-3xl text-[var(--red)]">{x[0]}</b>
              <h3 className="mt-6 font-serif text-xl">{x[1]}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                {x[2]}
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <ImageWithFallback
          src={heritage}
          alt="Kolkata tram and Howrah Bridge illustration"
          className="w-full rounded-2xl border border-[var(--line)] object-cover"
        />
      </section>
    </>
  )
}

function TopFive({
  onSelect,
  theme,
}: {
  onSelect: (pandal: (typeof pandals)[number]) => void
  theme: Theme
}) {
  const isLight = theme === "light"
  return (
    <aside className={`w-full max-w-md justify-self-end rounded-2xl border p-4 shadow-xl backdrop-blur-md ${isLight ? "border-[#b9aa91] bg-[#fffdf7d9] text-[#1c1917]" : theme === "babu" ? "border-white/35 bg-[#30150bb3] text-white" : "border-[#5d6d7e] bg-[#263642d9] text-white"}`}>
      <h2 className="font-serif text-xl">TOP 5 PANDALS</h2>
      <p className={`mt-2 text-xs ${isLight ? "text-[#514a42]" : "text-white/85"}`}>Based on Community Reviews</p>
      <div className="mt-4 space-y-2">
        {pandals.map((p, i) => (
          <button
            key={p[0]}
            onClick={() => onSelect(p)}
            className={`flex w-full items-center gap-3 rounded-xl border p-2 text-left transition hover:-translate-y-0.5 ${isLight ? "border-[#b9aa91] bg-[#f7f2e8] hover:border-[#8c2b20] hover:bg-[#fffdf7]" : "border-white/20 bg-black/15 hover:border-white/40 hover:bg-white/10"}`}
          >
            <span className="grid size-7 place-items-center rounded-full border border-[#edc166] text-xs text-[#edc166]">
              {p[0]}
            </span>
            <ImageWithFallback
              src={i < 2 ? photo1 : photo2}
              alt="Pandal preview"
              className="size-10 rounded-md object-cover"
            />
            <div className="min-w-0 flex-1">
              <b className="block truncate text-xs">{p[1]}</b>
              <span className={`text-xs ${isLight ? "text-[#514a42]" : "text-white/80"}`}>{p[2]}</span>
            </div>
            <span className="text-xs text-[#ffc94e]">★ {p[3]}</span>
          </button>
        ))}
      </div>
      <button className={`mt-4 w-full rounded-lg border py-3 text-xs font-semibold transition ${isLight ? "border-[#1c1917] hover:bg-[#1c1917]/10" : "border-white/45 hover:bg-white/10"}`}>
        VIEW ALL TOP 50 PANDALS →
      </button>
    </aside>
  )
}
function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="font-mono text-xs font-bold tracking-[.18em] text-[var(--red)]">
        {eyebrow}
      </p>
      <h2 className="mt-2 font-serif text-4xl">{title}</h2>
    </div>
  )
}
function Leaderboard() {
  return (
    <aside className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6">
      <div className="flex items-end justify-between">
        <h2 className="font-serif text-2xl">Leaderboard</h2>
        <button className="text-xs font-bold text-[var(--green)]">
          VIEW ALL →
        </button>
      </div>
      <div className="mt-4 grid grid-cols-3 rounded-lg border border-[var(--line)] text-center text-xs font-bold">
        <button className="bg-[#145a32] py-2 text-white">
          THIS SEASON
        </button>
        <button>ALL TIME</button>
        <button>FRIENDS</button>
      </div>
      <div className="mt-3 space-y-2">
        {[
          "Arindam Basu — 48 Pandals",
          "Ananya Sen — 46 Pandals",
          "Souvik Dutta — 43 Pandals",
          "Ritwik Ghosh — 41 Pandals",
          "Medha Roy — 40 Pandals",
        ].map((n, i) => (
          <p
            key={n}
            className="flex justify-between border-b border-[var(--line)] py-2 text-xs"
          >
            <b>
              {i + 1} &nbsp; {n}
            </b>
            <span>🏆</span>
          </p>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between rounded-xl border border-[var(--green)] bg-[#e9efdf] p-3 text-sm text-[var(--ink)]">
        <b className="bg-white text-black">12 &nbsp; YOU</b>
        <span className="text-black">32 Pandals · 5,430 pts</span>
      </div>
    </aside>
  )
}

function Gallery() {
  const [filter, setFilter] = useState("ALL")
  const [query, setQuery] = useState("")
  const [chosen, setChosen] = useState<typeof photos[0] | null>(null)
  const [upload, setUpload] = useState(false)
  const cats = [
    "ALL",
    "NORTH KOLKATA",
    "CENTRAL KOLKATA",
    "SOUTH KOLKATA",
    "LAKE TOWN",
    "EKDALIA",
  ]
  const shown = useMemo(
    () =>
      photos.filter(
        (p) =>
          (filter === "ALL" || p.area === filter) &&
          p.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [filter, query],
  )
  return (
    <main className="mx-auto max-w-7xl px-6 pb-16 pt-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionTitle eyebrow="COMMUNITY ARCHIVE · 2026" title="Pujo Gallery" />
        <button
          onClick={() => setUpload(true)}
          className="rounded-xl bg-[var(--red)] px-6 py-4 text-xs font-bold text-white"
        >
          UPLOAD YOUR PUJO MOMENT
        </button>
      </div>
      <p className="mt-4 text-[var(--muted)]">
        Kolkata through the eyes of Pujo Explorers.
      </p>
      <div className="mt-8 flex flex-wrap gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search pandals…"
          className="mr-2 rounded-full border border-[var(--line)] bg-[var(--panel)] px-4 py-2 text-sm outline-none"
        />
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            aria-pressed={filter === c}
            className={`rounded-full border px-4 py-2 text-xs font-bold ${
              filter === c
                ? "border-[var(--red)] bg-[var(--red)] text-white"
                : "border-[var(--line)]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="mt-8 columns-1 gap-6 sm:columns-2 lg:columns-3">
        {shown.map((p, i) => (
          <button
            key={p.name}
            onClick={() => setChosen(p)}
            className={`mb-6 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)] text-left shadow-sm transition hover:-translate-y-1 ${
              i === 2 || i === 4 ? "sm:mx-auto sm:w-[calc(100%-32px)]" : ""
            }`}
          >
            <ImageWithFallback
              src={p.src}
              alt={p.name}
              className="max-h-80 w-full object-cover"
            />
            <div className={`p-4 ${p.name === "College Square" ? "relative -left-2" : ""}`}>
              <p className="font-mono text-xs text-[var(--red)]">
                PHOTO · {p.area}
              </p>
              <h3 className="mt-1 font-serif text-xl">{p.name}</h3>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Photo by: {p.by} · 2026 Pujo
              </p>
            </div>
          </button>
        ))}
      </div>
      {chosen && (
        <Modal close={() => setChosen(null)}>
          <ImageWithFallback
            src={chosen.src}
            alt={chosen.name}
            className="max-h-[65vh] w-full rounded-xl object-contain"
          />
          <h2 className="mt-4 font-serif text-3xl">{chosen.name}</h2>
          <p className="text-sm text-[var(--muted)]">
            {chosen.area} · Photo by {chosen.by}
          </p>
        </Modal>
      )}
      {upload && (
        <Modal close={() => setUpload(false)}>
          <h2 className="font-serif text-3xl">Upload your Pujo moment</h2>
          <div className="mt-6 space-y-3">
            <label className="block rounded-xl border border-dashed border-[var(--line)] p-8 text-center text-sm">
              Choose Photos
              <br />
              <span className="text-xs text-[var(--muted)]">
                JPG, PNG up to 10MB
              </span>
            </label>
            <input
              placeholder="Pandal / Location"
              className="w-full rounded-xl border border-[var(--line)] p-4"
            />
            <textarea
              placeholder="Caption"
              className="w-full rounded-xl border border-[var(--line)] p-4"
            />
            <button
              onClick={() => setUpload(false)}
              className="w-full rounded-xl bg-[var(--red)] py-4 text-xs font-bold text-white"
            >
              UPLOAD
            </button>
          </div>
        </Modal>
      )}
    </main>
  )
}
function Modal({
  children,
  close,
}: {
  children: React.ReactNode
  close: () => void
}) {
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-[min(92vw,620px)] rounded-2xl bg-[var(--panel)] p-6 text-[var(--ink)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button aria-label="Close dialog" onClick={close} className="absolute right-4 top-3 text-xl">
          ×
        </button>
        {children}
      </div>
    </div>
  )
}

type Preference = "MOST NEARBY PANDALS" | "TOP PANDALS NEAR ME" | "BEST RATED PANDALS" | "TOP 50 FEATURED PANDALS"
type PlannerStop = { name: string; location: string; rating: number; featured: boolean; zone: number; image: string }
type RouteStop = PlannerStop & { travel: number; visit: number; arrival: number; departure: number }

const plannerStarts = ["Salt Lake", "Park Street", "Esplanade", "Howrah", "Shyambazar", "Gariahat", "New Alipore", "College Street"]
const timeLimits = [
  ["1 HOUR", 60], ["2 HOURS", 120], ["3 HOURS", 180], ["4 HOURS", 240],
  ["5 HOURS", 300], ["6 HOURS", 360], ["8 HOURS", 480], ["FULL DAY", 600],
] as const
const customDurations = [
  ["30 MIN", 30], ["45 MIN", 45], ["1 HR", 60], ["1 HR 30 MIN", 90], ["2 HR", 120], ["2 HR 30 MIN", 150],
  ["3 HR", 180], ["3 HR 30 MIN", 210], ["4 HR", 240], ["5 HR", 300], ["6 HR", 360], ["8 HR", 480],
] as const
const plannerStops: PlannerStop[] = [
  { name: "Sreebhumi Sporting Club", location: "Lake Town", rating: 4.9, featured: true, zone: 0, image: photo1 },
  { name: "Ekdalia Evergreen Club", location: "Ekdalia", rating: 4.8, featured: true, zone: 5, image: photo2 },
  { name: "Santosh Mitra Square", location: "Bowbazar", rating: 4.8, featured: true, zone: 2, image: photo3 },
  { name: "College Square", location: "College Street", rating: 4.7, featured: true, zone: 7, image: durga },
  { name: "Bagbazar Sarbojanin", location: "Bagbazar", rating: 4.7, featured: true, zone: 4, image: galleryReplacement },
  { name: "Ballygunge Cultural", location: "Ballygunge", rating: 4.6, featured: false, zone: 5, image: photo2 },
  { name: "Mohammed Ali Park", location: "Central Kolkata", rating: 4.6, featured: true, zone: 2, image: photo3 },
  { name: "Suruchi Sangha", location: "New Alipore", rating: 4.5, featured: true, zone: 6, image: durga },
  { name: "Kumartuli Park", location: "Kumartuli", rating: 4.5, featured: false, zone: 4, image: galleryReplacement },
  { name: "Tridhara Sammilani", location: "Gariahat", rating: 4.4, featured: false, zone: 5, image: photo1 },
  { name: "Hatibagan Nabin Pally", location: "Shyambazar", rating: 4.4, featured: false, zone: 4, image: photo2 },
  { name: "Howrah Sarat Sadan", location: "Howrah", rating: 4.3, featured: false, zone: 3, image: photo3 },
]

const formatDuration = (minutes: number) => `${Math.floor(minutes / 60) ? `${Math.floor(minutes / 60)} HR` : ""}${Math.floor(minutes / 60) && minutes % 60 ? " " : ""}${minutes % 60 ? `${minutes % 60} MIN` : ""}`
const formatClock = (minutes: number) => {
  const hour = Math.floor(minutes / 60) % 24
  const minute = minutes % 60
  const period = hour >= 12 ? "PM" : "AM"
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${period}`
}
const startToMinutes = (time: string) => {
  const [clock, period] = time.split(" ")
  const [hour, minute] = clock.split(":").map(Number)
  return (hour % 12 + (period === "PM" ? 12 : 0)) * 60 + minute
}

function buildRoute(start: string, budget: number, preference: Preference, startTime: string) {
  const startZone = Math.max(0, plannerStarts.indexOf(start))
  const distance = (stop: PlannerStop) => Math.min(Math.abs(stop.zone - startZone), 8 - Math.abs(stop.zone - startZone))
  let candidates = [...plannerStops]
  if (preference === "MOST NEARBY PANDALS") candidates.sort((a, b) => distance(a) - distance(b) || b.rating - a.rating)
  if (preference === "TOP PANDALS NEAR ME") candidates.sort((a, b) => Number(b.featured) - Number(a.featured) || distance(a) - distance(b) || b.rating - a.rating)
  if (preference === "BEST RATED PANDALS") candidates.sort((a, b) => b.rating - a.rating || distance(a) - distance(b))
  if (preference === "TOP 50 FEATURED PANDALS") candidates = candidates.filter((stop) => stop.featured).sort((a, b) => distance(a) - distance(b) || b.rating - a.rating)
  const route: RouteStop[] = []
  let used = 0
  candidates.forEach((stop, index) => {
    const travel = index === 0 ? 6 + distance(stop) * 2 : 10 + ((stop.zone + index * 3 + startZone) % 10)
    const visit = stop.featured && preference === "TOP 50 FEATURED PANDALS" ? 40 : stop.featured ? 35 : 25
    if (used + travel + visit <= budget && route.length < 10) {
      const arrival = startToMinutes(startTime) + used + travel
      route.push({ ...stop, travel, visit, arrival, departure: arrival + visit })
      used += travel + visit
    }
  })
  if (!route.length) {
    const stop = candidates[0]
    const travel = Math.min(10, Math.max(5, budget - 20))
    const visit = Math.max(20, budget - travel)
    route.push({ ...stop, travel, visit, arrival: startToMinutes(startTime) + travel, departure: startToMinutes(startTime) + travel + visit })
  }
  return route
}

function Planning() {
  const [startingPoint, setStartingPoint] = useState("")
  const [timeLimit, setTimeLimit] = useState("")
  const [customDuration, setCustomDuration] = useState("2 HR 30 MIN")
  const [preference, setPreference] = useState<Preference>("TOP PANDALS NEAR ME")
  const [startTime, setStartTime] = useState("5:00 PM")
  const [route, setRoute] = useState<RouteStop[] | null>(null)
  const [error, setError] = useState("")
  const minutes = timeLimit === "CUSTOM" ? customDurations.find(([label]) => label === customDuration)?.[1] ?? 150 : timeLimits.find(([label]) => label === timeLimit)?.[1] ?? 0
  const build = () => {
    if (!startingPoint.trim()) return setError("Choose a starting point to build your route.")
    if (!timeLimit) return setError("Choose how much time you have.")
    setError("")
    setRoute(buildRoute(startingPoint.trim(), minutes, preference, startTime))
  }
  return (
    <main className="mx-auto max-w-7xl px-6 pb-16 pt-32">
      {!route ? <>
        <SectionTitle eyebrow="PUJO ROUTE ENGINE" title="Plan your Pujo" />
        <p className="mt-3 text-[var(--muted)]">Choose your starting point, pace, and what you want to discover.</p>
        <div className="mt-9 grid max-w-4xl gap-6 rounded-3xl border border-[var(--line)] bg-[var(--panel)] p-6 md:grid-cols-2">
          <Field label="STARTING POINT"><input list="planner-starts" value={startingPoint} onChange={(e) => setStartingPoint(e.target.value)} placeholder="Where are you starting from?" className="input" /><datalist id="planner-starts">{plannerStarts.map((place) => <option key={place} value={place} />)}</datalist></Field>
          <Field label="START TIME"><select value={startTime} onChange={(e) => setStartTime(e.target.value)} className="input bg-black text-white [&>option]:bg-black [&>option]:text-white">{["4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM"].map((time) => <option key={time}>{time}</option>)}</select></Field>
          <Field label="TIME LIMIT"><div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{timeLimits.map(([label]) => <button type="button" key={label} onClick={() => setTimeLimit(label)} aria-pressed={timeLimit === label} className={`min-h-10 rounded-lg border px-2 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--red)] ${timeLimit === label ? "border-[var(--red)] bg-[#f5ded7] text-[#6f1d2a]" : "border-[var(--line)] hover:bg-black/5"}`}>{label}</button>)}<button type="button" onClick={() => setTimeLimit("CUSTOM")} aria-pressed={timeLimit === "CUSTOM"} className={`min-h-10 rounded-lg border px-2 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--red)] ${timeLimit === "CUSTOM" ? "border-[var(--red)] bg-[#f5ded7] text-[#6f1d2a]" : "border-[var(--line)] hover:bg-black/5"}`}>CUSTOM</button></div>{timeLimit === "CUSTOM" && <select aria-label="Custom duration" value={customDuration} onChange={(e) => setCustomDuration(e.target.value)} className="input mt-3">{customDurations.map(([label]) => <option key={label}>{label}</option>)}</select>}</Field>
          <Field label="PREFERENCE"><select value={preference} onChange={(e) => setPreference(e.target.value as Preference)} className="input bg-black text-white [&>option]:bg-black [&>option]:text-white">{(["MOST NEARBY PANDALS", "TOP PANDALS NEAR ME", "BEST RATED PANDALS", "TOP 50 FEATURED PANDALS"] as Preference[]).map((choice) => <option key={choice}>{choice}</option>)}</select></Field>
          {error && <p role="alert" className="rounded-xl border border-[#a5332b] bg-[#fce8e4] px-4 py-3 text-sm text-[#6f1d2a] md:col-span-2">{error}</p>}
          <button onClick={build} className="rounded-xl bg-[var(--red)] px-6 py-4 text-xs font-bold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--red)] md:col-span-2">BUILD MY PUJO ROUTE →</button>
        </div>
      </> : <RouteResult route={route} start={startingPoint} budget={minutes} preference={preference} onAdjust={() => setRoute(null)} />}
    </main>
  )
}
function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <label>
      <span className="mb-2 block font-mono text-xs font-bold tracking-widest text-[var(--red)]">
        {label}
      </span>
      {children}
    </label>
  )
}
function RouteResult({ route, start, budget, preference, onAdjust }: { route: RouteStop[]; start: string; budget: number; preference: Preference; onAdjust: () => void }) {
  const travel = route.reduce((total, stop) => total + stop.travel, 0)
  const exploring = route.reduce((total, stop) => total + stop.visit, 0)
  const limited = budget <= 45
  return (
    <>
      <SectionTitle eyebrow="ROUTE GENERATED" title="Your Pujo Plan" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
        <div className="relative min-h-[510px] overflow-hidden rounded-3xl border border-[#775f43] bg-[#382619] p-7 text-[#f7ead1]">
          <ImageWithFallback
            src={plannerBoard}
            alt="Kolkata route investigation board"
            className="absolute inset-0 size-full object-cover opacity-25"
          />
          <div className="relative">
            <p className="font-mono text-xs tracking-widest text-[#efc667]">
              CASE ROUTE · {start.toUpperCase()}
            </p>
            <div className="mt-10 space-y-8">
              <div className="relative flex items-center gap-4 before:absolute before:left-5 before:top-10 before:h-9 before:border-l before:border-dashed before:border-[#d98a69]">
                <span className="grid size-10 place-items-center rounded-full bg-[#bd452f] text-[10px] font-bold">START</span><div><b>{start}</b><p className="text-xs text-white/70">Route begins here</p></div>
              </div>
              {route.map((stop, i) => (
                <div
                  key={stop.name}
                  className="relative flex items-center gap-4 before:absolute before:left-5 before:top-10 before:h-9 before:border-l before:border-dashed before:border-[#d98a69] last:before:hidden"
                >
                  <span className="grid size-10 place-items-center rounded-full bg-[#bd452f] text-xs font-bold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <b>{stop.name}</b>
                    <p className="text-xs text-white/70">{formatClock(stop.arrival)} · {stop.location}</p>
                    <p className="mt-1 font-mono text-[10px] tracking-wider text-[#efc667]">↓ {stop.travel} MIN TRAVEL</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              [String(route.length), "PANDALS"],
              [formatDuration(travel + exploring), "TOTAL"],
              [formatDuration(travel), "TRAVEL"],
              [formatDuration(exploring), "EXPLORING"],
            ].map((s) => (
              <div
                key={s[1]}
                className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-4 text-center"
              >
                <b className="font-serif text-xl">{s[0]}</b>
                <p className="mt-2 text-xs text-[var(--muted)]">{s[1]}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 font-mono text-xs font-bold tracking-widest text-[var(--red)]">
            OPTIMIZED FOR: {preference} · STARTING FROM: {start.toUpperCase()} · TIME AVAILABLE: {formatDuration(budget)}
          </p>
          {limited && <p className="mt-3 rounded-lg bg-[#f5ded7] px-3 py-2 text-sm text-[#6f1d2a]">Your time is limited. We've selected the best nearby stop.</p>}
          <div className="mt-3 space-y-3">
            {route.map((stop, i) => (
              <div
                key={stop.name}
                className="flex gap-4 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4"
              >
                <ImageWithFallback
                  src={stop.image}
                  alt={stop.name}
                  className="size-16 rounded-xl object-cover"
                />
                <div>
                  <p className="font-mono text-xs text-[var(--red)]">
                    {String(i + 1).padStart(2, "0")} · {formatDuration(stop.visit)} VISIT
                  </p>
                  <h3 className="font-serif text-xl">{stop.name}</h3>
                  <p className="text-xs text-[var(--muted)]">
                    {stop.location} · {formatClock(stop.arrival)} – {formatClock(stop.departure)} · {stop.travel} MIN TRAVEL
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex gap-4">
            <button
              onClick={onAdjust}
              className="rounded-xl border border-[var(--line)] px-4 py-4 text-xs font-bold"
            >
              ADJUST PLAN
            </button>
            <button className="rounded-xl bg-[var(--green)] px-4 py-4 text-xs font-bold text-white">
              SAVE ROUTE
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

function AppShell() {
  const [tab, setTab] = useState<Tab>("home")
  const [theme, setTheme] = useState<Theme>("light")
  const style =
    theme === "dark"
      ? {
          "--paper": "#211c1a",
          "--panel": "#263642",
          "--ink": "#fdfefe",
          "--muted": "#d5dde1",
          "--red": "#c0392b",
          "--green": "#1e8449",
          "--gold": "#f5ca61",
          "--line": "#5d6d7e",
          "--focus": "#f5ca61",
        }
      : theme === "babu"
        ? {
            "--paper": "rgba(0, 0, 0, 0.72)",
            "--panel": "rgba(253, 254, 254, 0.14)",
            "--ink": "#fdfefe",
            "--muted": "#d5dde1",
            "--red": "#c0392b",
            "--green": "#176b3a",
            "--line": "rgba(253, 254, 254, 0.55)",
            "--focus": "#fdfefe",
            backgroundImage: `url(${babuBackground})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
            backgroundAttachment: "fixed",
            backgroundRepeat: "no-repeat",
          }
        : {} as React.CSSProperties
  return (
    <div
      style={style as React.CSSProperties}
      className={`${
        theme === "babu" ? "babu" : ""
      } isolate min-h-screen bg-[var(--paper)] text-[var(--ink)] transition-colors duration-500`}
    >
      {theme === "babu" && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 border border-white/10 bg-black/45 backdrop-blur-[2px]"
        />
      )}
      <nav className="fixed inset-x-0 top-0 z-40 h-16 border-b border-[var(--line)] bg-[color:var(--paper)]/95 px-4 py-0 backdrop-blur sm:px-6 md:px-8">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 sm:gap-6">
          <Brand compact />
          <div className="hidden gap-6 md:flex">
            {(["home", "gallery", "planning"] as Tab[]).map((x) => (
              <button
                onClick={() => setTab(x)}
                key={x}
                aria-current={tab === x ? "page" : undefined}
                className={`rounded-md border px-3 py-2 text-xs font-bold uppercase tracking-widest transition-colors duration-200 ${
                  tab === x
                    ? "border-[#6f1d2a] bg-[#6f1d2a] text-white shadow-sm"
                    : "border-transparent hover:bg-black/5"
                }`}
              >
                {x}
              </button>
            ))}
          </div>
          <div className="flex h-14 w-24 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] p-0 text-xs font-bold">
            <button
              aria-label="Light mode"
              aria-pressed={theme === "light"}
              onClick={() => setTheme("light")}
              className={`rounded px-1.5 py-1 ${
                theme === "light" ? "bg-[#f3db9a]" : ""
              }`}
            >
              ☼
            </button>
            <button
              aria-label="Dark mode"
              aria-pressed={theme === "dark"}
              onClick={() => setTheme("dark")}
              className={`rounded px-1.5 py-1 ${
                theme === "dark" ? "bg-[#5d6d7e] text-white" : ""
              }`}
            >
              ◐
            </button>
            <button
              aria-label="Babu Moshai mode"
              aria-pressed={theme === "babu"}
              onClick={() => setTheme("babu")}
              className={`rounded px-1.5 py-1 ${
                theme === "babu" ? "bg-[var(--red)] text-white" : ""
              }`}
            >
              ♛
            </button>
          </div>
        </div>
      </nav>
      {tab === "home" ? (
        <Home theme={theme} />
      ) : tab === "gallery" ? (
        <Gallery />
      ) : (
        <Planning />
      )}
      <footer className="border-t border-[var(--line)] px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6">
          <div>
            <Brand />
            <p className="mt-4 max-w-xs text-sm text-[var(--muted)]">
              Celebrating tradition. Connecting people. Preserving the soul of
              Kolkata.
            </p>
          </div>
          <ImageWithFallback
            src={taxi}
            alt="Vintage Kolkata taxi mural"
            className="h-24 max-w-[270px] object-contain"
          />
        </div>
      </footer>
    </div>
  )
}
export default function App() {
  const [inside, setInside] = useState(false)
  return inside ? <AppShell /> : <Login enter={() => setInside(true)} />
}
