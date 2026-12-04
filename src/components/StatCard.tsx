import { formatPrice, useCountUp } from '../lib/hooks'

type StatCardProps = {
  label: string
  value: number | string
  delta?: string
  deltaTone?: 'up' | 'down' | 'neutral'
  note?: string
  icon?: string
  money?: boolean
  className?: string
}

const toneClasses: Record<NonNullable<StatCardProps['deltaTone']>, string> = {
  up: 'bg-success-container text-on-success-container',
  down: 'bg-warning-container text-on-warning-container',
  neutral: 'bg-light-surface-container-high text-light-on-surface-variant',
}

export function StatCard({
  label,
  value,
  delta,
  deltaTone = 'neutral',
  note,
  icon,
  money = false,
  className = '',
}: StatCardProps) {
  const numeric = typeof value === 'number'
  const { ref, value: animated } = useCountUp(numeric ? value : 0)

  const display = numeric
    ? money
      ? formatPrice(animated)
      : Math.round(animated).toLocaleString('en-US')
    : value

  return (
    <article
      ref={ref}
      className={`surface surface-hover group relative overflow-hidden p-6 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-light-primary/[0.06] blur-2xl transition-transform duration-500 group-hover:scale-125"
      />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="font-label text-label-sm uppercase tracking-[0.08em] text-light-on-surface-variant">
            {label}
          </p>
          <p className="mt-2 font-display text-[32px] font-semibold leading-tight tracking-[-0.5px] text-light-on-surface tabular-nums">
            {display}
          </p>
        </div>
        {icon ? (
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-light-surface-container-low text-light-primary">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {icon}
            </span>
          </span>
        ) : null}
      </div>
      <div className="relative mt-3 flex items-center gap-2">
        {delta ? <span className={`badge ${toneClasses[deltaTone]}`}>{delta}</span> : null}
        {note ? (
          <span className="font-body text-body-sm text-light-on-surface-variant">{note}</span>
        ) : null}
      </div>
    </article>
  )
}
