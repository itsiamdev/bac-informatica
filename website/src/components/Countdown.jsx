
import { useEffect, useState } from "react";

const BAC_DATE = new Date("2027-06-29T09:00:00+03:00").getTime();

export default function BACCountdown() {
  const calculateTime = () => {
    const difference = BAC_DATE - Date.now();

    if (difference <= 0) {
      return null;
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTime);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!timeLeft) {
    return (
      <section
        className="mt-7 max-w-[620px] rounded-2xl border border-[rgba(146,157,181,0.28)] bg-white/75 p-5 shadow-[0_16px_38px_rgba(16,32,58,0.06)] backdrop-blur-lg sm:p-6"
        role="status"
      >
        <p className="m-0 font-semibold text-[#223e9a]">
          Examenul de Bacalaureat a început!
        </p>
      </section>
    );
  }

  const items = [
    { label: "Zile", value: timeLeft.days },
    { label: "Ore", value: timeLeft.hours },
    { label: "Minute", value: timeLeft.minutes },
    { label: "Secunde", value: timeLeft.seconds },
  ];

  return (
    <section
      className="mt-7 max-w-[620px] rounded-2xl border border-[rgba(146,157,181,0.28)] bg-white/75 p-5 shadow-[0_16px_38px_rgba(16,32,58,0.06)] backdrop-blur-lg sm:p-6"
      aria-label="Countdown până la Bacalaureatul 2027"
    >
      <h2 className="m-0 text-lg font-bold tracking-[-0.03em] text-[#1c2a45]">
        Timp rămas până la Bacalaureat 2027
      </h2>
      <p className="mb-4 mt-1 text-sm leading-relaxed text-[#5a6884]">
        Pregătirea ta începe acum. Rămâi concentrat!
      </p>

      <div
        className="grid grid-cols-4 gap-2.5 max-[480px]:grid-cols-2"
        role="timer"
        aria-label="Timp rămas"
      >
        {items.map((item) => (
          <div
            className="flex min-w-0 flex-col items-center rounded-xl border border-[rgba(91,112,177,0.18)] bg-[linear-gradient(145deg,#fff,#f3f6ff)] px-2 py-3 text-center"
            key={item.label}
          >
            <span className="text-[clamp(1.5rem,5vw,2rem)] font-extrabold tabular-nums leading-none text-[#2d4bf0]">
              {String(item.value).padStart(2, "0")}
            </span>
            <small className="mt-2 text-[0.68rem] font-bold tracking-[0.1em] text-[#5a6884] uppercase">
              {item.label}
            </small>
          </div>
        ))}
      </div>
    </section>
  );
}
