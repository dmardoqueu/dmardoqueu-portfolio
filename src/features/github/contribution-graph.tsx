interface Day {
  date: string;
  count: number;
  level: number;
}

const LEVEL_OPACITY = [0.06, 0.28, 0.5, 0.75, 1];

/**
 * Heatmap de contribuições desenhado no design system (âmbar sobre preto),
 * renderizado no servidor — zero JS no cliente.
 */
export function ContributionGraph({ days }: { days: Day[] }) {
  // agrupa em semanas (colunas), como o GitHub
  const weeks: Day[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div className="overflow-x-auto pb-2" role="img" aria-label="Gráfico de contribuições no GitHub nos últimos 12 meses">
      <div className="flex w-max gap-[3px]">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.map((day) => (
              <div
                key={day.date}
                title={`${day.date}: ${day.count} contribuições`}
                className="size-[10px] rounded-[2px]"
                style={{
                  backgroundColor:
                    day.level === 0
                      ? "color-mix(in oklch, var(--fg) 6%, transparent)"
                      : `color-mix(in oklch, var(--accent) ${LEVEL_OPACITY[day.level] * 100}%, transparent)`,
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
