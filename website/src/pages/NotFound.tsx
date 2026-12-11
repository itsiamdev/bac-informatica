import MainLayout from "../components/MainLayout";

export default function NotFound() {
  return (
    <MainLayout>
      <section className="grid grid-cols-1 items-center gap-7 pt-20 pb-10 max-[560px]:pt-12" aria-labelledby="not-found-title">
        <div className="max-w-[760px]">
          <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Eroare 404</p>
          <h1 className="my-4 max-w-[760px] text-[clamp(2.6rem,5vw,4.6rem)] leading-[1.02] tracking-[-0.06em]" id="not-found-title">Pagina nu a fost găsită</h1>
          <p className="max-w-[620px] text-[1.08rem] leading-[1.7] text-[#5a6884]">
            Adresa accesată este incorectă sau pagina nu mai este disponibilă.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[linear-gradient(135deg,#2d4bf0,#3c7ef2)] px-[1.4rem] py-[0.9rem] font-bold text-white no-underline shadow-[0_16px_30px_rgba(45,75,240,0.2)] transition-transform duration-150 hover:-translate-y-px" href="/">
              Înapoi la pagina principală
            </a>
            <a className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#edf2ff] px-[1.4rem] py-[0.9rem] font-bold text-[#223e9a] no-underline transition-transform duration-150 hover:-translate-y-px" href="/profiles">
              Alege un profil
            </a>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
