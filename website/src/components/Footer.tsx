function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.776.418-1.305.762-1.605-2.665-.3-5.467-1.334-5.467-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.655 1.653.243 2.874.12 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.628-5.479 5.922.43.372.823 1.103.823 2.222 0 1.604-.015 2.896-.015 3.286 0 .319.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-[rgba(146,157,181,0.2)] py-12 text-[#526078] max-[560px]:mt-9 max-[560px]:pt-8">
      <div className="grid grid-cols-[minmax(280px,2.4fr)_repeat(3,minmax(130px,1fr))] gap-[clamp(24px,4vw,64px)] pb-[38px] max-[820px]:grid-cols-2 max-[560px]:grid-cols-1 max-[560px]:gap-7 max-[560px]:pb-7">
        <div>
          <div className="flex items-center gap-3.5">
            <a className="inline-flex items-center gap-[11px] text-[1.05rem] font-extrabold tracking-[-0.03em] text-[#182235] no-underline" href="/" aria-label="BAC Informatică - Acasă">
              <img className="h-[38px] w-[38px] rounded-[9px]" src="/favicon.svg" alt="" />
              <span>BAC Informatică</span>
            </a>
          </div>
          <p className="mt-3 max-w-[430px] text-[0.88rem] leading-[1.7] text-[#68758a]">
            Resurse pentru o pregătire clară și organizată la Bacalaureatul de informatică.
          </p>
        </div>

        <section aria-labelledby="footer-profiles-title">
          <h2 className="mb-3.5 mt-[3px] text-[0.95rem] font-bold tracking-[0.02em] text-[#182235]" id="footer-profiles-title">Profiluri</h2>
          <ul className="m-0 grid list-none gap-3 p-0">
            <li><a className="text-[0.88rem] text-[#68758a] no-underline hover:text-[#2d4bf0] hover:underline" href="/mate-info">Mate-Info</a></li>
            <li><a className="text-[0.88rem] text-[#68758a] no-underline hover:text-[#2d4bf0] hover:underline" href="/stiinte-ale-naturii">Științe ale naturii</a></li>
          </ul>
        </section>

        <section aria-labelledby="footer-about-title">
          <h2 className="mb-3.5 mt-[3px] text-[0.95rem] font-bold tracking-[0.02em] text-[#182235]" id="footer-about-title">Despre</h2>
          <ul className="m-0 grid list-none gap-3 p-0">
            <li><a className="text-[0.88rem] text-[#68758a] no-underline hover:text-[#2d4bf0] hover:underline" href="/cuprins">Cuprins</a></li>
            <li>
              <a className="text-[0.88rem] text-[#68758a] no-underline hover:text-[#2d4bf0] hover:underline" href="/project">Proiect</a>
            </li>
            <li><a className="text-[0.88rem] text-[#68758a] no-underline hover:text-[#2d4bf0] hover:underline" href="/privacy">Politica de confidențialitate</a></li>
            <li><a className="text-[0.88rem] text-[#68758a] no-underline hover:text-[#2d4bf0] hover:underline" href="/developer">Dezvoltator</a></li>
            <li><a className="text-[0.88rem] text-[#68758a] no-underline hover:text-[#2d4bf0] hover:underline" href="/terms">Termeni și condiții</a></li>
          </ul>
        </section>

        <section aria-labelledby="footer-contact-title">
          <h2 className="mb-3.5 mt-[3px] text-[0.95rem] font-bold tracking-[0.02em] text-[#182235]" id="footer-contact-title">Contact</h2>
          <ul className="m-0 grid list-none gap-3 p-0">
            <li><a className="text-[0.88rem] text-[#68758a] no-underline hover:text-[#2d4bf0] hover:underline" href="/contribuie">Contribuie</a></li>
            <li>
              <a
                className="text-[0.88rem] text-[#68758a] no-underline hover:text-[#2d4bf0] hover:underline"
                href="https://github.com/itsiamdev/bac-informatica-stiintele-naturii/issues"
                target="_blank"
                rel="noreferrer"
              >
                Întrebări și sugestii
              </a>
            </li>
            <li>
              <a
                className="inline-flex items-center gap-[7px] text-[0.88rem] text-[#68758a] no-underline hover:text-[#2d4bf0] hover:underline"
                href="https://github.com/itsiamdev/bac-informatica-stiintele-naturii/issues"
                target="_blank"
                rel="noreferrer"
              >
                <GithubIcon className="h-4 w-4 shrink-0" />
                Contactează echipa
              </a>
            </li>
          </ul>
        </section>
      </div>

      <div className="flex items-center justify-center gap-3.5 border-t border-[rgba(146,157,181,0.2)] pt-[18px] text-center text-xs text-[#68758a] max-[560px]:flex-col max-[560px]:gap-1.5">
        <span>© {new Date().getFullYear()} BAC Informatică. Toate drepturile rezervate.</span>
      </div>
    </footer>
  );
}
