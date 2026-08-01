"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/section";

interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

const STATS: Stat[] = [
  { value: 27, label: "Достижений в каталоге" },
  { value: 2, label: "Зарегистрированных программы для ЭВМ" },
  { value: 3, label: "Научные публикации / доклады" },
  { value: 4, suffix: "-й курс", label: "Обучение в СПбГУТ, диплом с отличием" }
];

function useCountUp(target: number, active: boolean, duration = 1200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    let frame: number;

    const step = (timestamp: number) => {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [active, target, duration]);

  return value;
}

function StatItem({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const count = useCountUp(stat.value, inView);

  return (
    <div ref={ref} className="text-center sm:text-left">
      <p className="font-display text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
        {count}
        {stat.suffix ?? ""}
      </p>
      <p className="mt-2 text-sm leading-snug text-text-secondary">{stat.label}</p>
    </div>
  );
}

export function StatsCounter() {
  return (
    <section className="border-y border-border/70 bg-surface/40 py-12">
      <Container className="grid grid-cols-2 gap-8 sm:grid-cols-4">
        {STATS.map((stat) => (
          <StatItem key={stat.label} stat={stat} />
        ))}
      </Container>
    </section>
  );
}
