import InstallAppButton from "./InstallAppButton";

export default function Navbar() {
  return (
    <header className="mb-2 flex min-h-[78px] items-center justify-between gap-5 border-b border-[rgba(146,157,181,0.18)] py-6 max-[560px]:flex-col max-[560px]:items-start">
      <a className="text-[1.15rem] font-extrabold tracking-[-0.04em] text-[#172033] no-underline" href="/">
        BAC Informatică
      </a>
      <nav
        className="flex items-center gap-1 rounded-full border border-[rgba(146,157,181,0.22)] bg-white/70 p-[7px] text-[0.9rem] font-semibold text-[#546079] shadow-[0_8px_24px_rgba(40,58,94,0.05)] max-[560px]:w-full max-[560px]:flex-wrap max-[560px]:rounded-[14px]"
        aria-label="Navigare principală"
      >
        <a className="rounded-full px-3 py-2 no-underline transition-colors hover:bg-[#edf2ff] hover:text-[#2d4bf0] max-[560px]:flex-1 max-[560px]:text-center" href="/">Acasă</a>
        <a className="rounded-full px-3 py-2 no-underline transition-colors hover:bg-[#edf2ff] hover:text-[#2d4bf0] max-[560px]:flex-1 max-[560px]:text-center" href="/cuprins">Cuprins</a>
        <a className="rounded-full px-3 py-2 no-underline transition-colors hover:bg-[#edf2ff] hover:text-[#2d4bf0] max-[560px]:flex-1 max-[560px]:text-center" href="/profiles">Profiluri</a>
        <a className="rounded-full px-3 py-2 no-underline transition-colors hover:bg-[#edf2ff] hover:text-[#2d4bf0] max-[560px]:flex-1 max-[560px]:text-center" href="/mate-info">Mate-Info</a>
        <a className="rounded-full px-3 py-2 no-underline transition-colors hover:bg-[#edf2ff] hover:text-[#2d4bf0] max-[560px]:flex-1 max-[560px]:text-center" href="/stiinte-ale-naturii">Științe ale naturii</a>
        <a className="rounded-full px-3 py-2 no-underline transition-colors hover:bg-[#edf2ff] hover:text-[#2d4bf0] max-[560px]:flex-1 max-[560px]:text-center" href="/contribuie">Contribuie</a>
      </nav>
      <InstallAppButton />
    </header>
  );
}
