import type { FC } from 'react';

export const ResumeEntry: FC<{
  title: string;
  subtitle?: string;
  subtitleTone?: 'primary' | 'muted';
  period?: string;
  location?: string;
  summary?: string;
  highlights: string[];
  href?: string;
  hrefLabel?: string;
}> = ({
  title,
  subtitle,
  subtitleTone = 'primary',
  period,
  location,
  summary,
  highlights,
  href,
  hrefLabel,
}) => (
  <article className="py-6 first:pt-0 last:pb-0">
    <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
      <div>
        <h3 className="text-base font-medium">{title}</h3>
        {subtitle && (
          <p
            className={`mt-0.5 text-sm ${
              subtitleTone === 'primary'
                ? 'text-primary'
                : 'text-base-content/80'
            }`}>
            {subtitle}
          </p>
        )}
      </div>
      {(period || href) && (
        <div className="flex items-center gap-3">
          {period && (
            <span className="badge badge-ghost badge-sm rounded-full">
              {period}
            </span>
          )}
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="text-primary text-sm hover:underline"
              aria-label={`Open ${title}`}>
              {hrefLabel ?? href.replace(/^https?:\/\//, '')}
            </a>
          )}
        </div>
      )}
    </div>
    {location && (
      <p className="text-base-content/70 mb-3 text-xs">{location}</p>
    )}
    {summary && (
      <p className="text-base-content/90 mb-4 text-sm leading-relaxed">
        {summary}
      </p>
    )}
    <ul className="flex flex-col gap-1.5">
      {highlights.map((highlight) => (
        <li key={highlight} className="text-base-content/90 text-sm">
          <span className="text-primary mr-2">&rsaquo;</span>
          {highlight}
        </li>
      ))}
    </ul>
  </article>
);

ResumeEntry.displayName = 'ResumeEntry';
