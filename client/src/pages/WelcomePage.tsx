import { useNavigate } from "react-router";

export function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background mesh */}
      <div className="absolute inset-0 bg-kiosk-bg gradient-mesh" />

      {/* Animated orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-kiosk-primary/10 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-kiosk-accent/10 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "1.5s" }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-10 animate-fade-in">
        {/* Logo / Icon */}
        <div className="relative">
          <div className="w-24 h-24 rounded-3xl gradient-primary flex items-center justify-center shadow-glow animate-bounce-in">
            <svg
              className="w-12 h-12 text-white"
              fill="none"
              aria-hidden="true"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
              />
            </svg>
          </div>
          <div className="absolute -inset-2 rounded-3xl gradient-primary opacity-20 blur-xl" />
        </div>

        {/* Title */}
        <div className="text-center space-y-3">
          <h1 className="text-5xl font-bold text-kiosk-text animate-slide-up">
            Касса <span className="text-gradient">самообслуживания</span>
          </h1>
          <p className="text-lg text-kiosk-text-muted animate-slide-up stagger-1">
            Сканируйте товары, взвешивайте, оплачивайте
          </p>
        </div>

        {/* CTA Button */}
        <button
          type="button"
          onClick={() => navigate("/kiosk")}
          className="group relative px-14 py-5 gradient-primary text-white text-xl font-semibold rounded-2xl shadow-glow hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 animate-slide-up stagger-2"
        >
          <span className="relative z-10">Начать покупку</span>
          <div className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>

        {/* Steps hint */}
        <div className="flex items-center gap-8 text-sm text-kiosk-text-muted animate-slide-up stagger-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-kiosk-primary/10 flex items-center justify-center text-kiosk-primary font-semibold">
              1
            </div>
            <span>Сканируйте</span>
          </div>
          <div className="w-8 h-px bg-kiosk-border" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-kiosk-primary/10 flex items-center justify-center text-kiosk-primary font-semibold">
              2
            </div>
            <span>Взвесьте</span>
          </div>
          <div className="w-8 h-px bg-kiosk-border" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-kiosk-primary/10 flex items-center justify-center text-kiosk-primary font-semibold">
              3
            </div>
            <span>Оплатите</span>
          </div>
        </div>
      </div>
    </div>
  );
}
