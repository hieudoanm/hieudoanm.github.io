import type { FC } from 'react';
import type { IconType } from 'react-icons';
import {
  PiDownloadSimple,
  PiEnvelopeSimple,
  PiFilePdf,
  PiFolderOpen,
  PiGithubLogo,
  PiGlobe,
  PiLinkedinLogo,
  PiMapPin,
} from 'react-icons/pi';
import {
  RESUME_EDUCATION,
  RESUME_EXPERIENCE,
  RESUME_PROFILE,
  RESUME_PROJECTS,
  RESUME_SKILLS,
} from './data';
import {
  EducationSection,
  ExperienceSection,
  ProjectSection,
  SkillSection,
} from './Sections';

const contactChipClass =
  'border-base-content/20 text-base-content/80 hover:border-primary/50 hover:text-primary flex items-center gap-2 rounded-full border px-4 py-2 transition-colors';

const ContactChip: FC<{
  href: string;
  label: string;
  icon: IconType;
}> = ({ href, label, icon: Icon }) => (
  <a href={href} target="_blank" rel="noreferrer" className={contactChipClass}>
    <Icon className="h-3.5 w-3.5" />
    {label}
  </a>
);

export const ResumeView: FC = () => (
  <div className="mx-auto w-full max-w-4xl px-6 py-10">
    <section className="flex flex-col items-center py-14 text-center">
      <span className="badge badge-primary mb-6 rounded-full">
        {RESUME_PROFILE.title}
      </span>
      <h1 className="mb-4 text-4xl md:text-5xl">{RESUME_PROFILE.name}</h1>
      <p className="text-base-content/80 mb-8 max-w-2xl text-sm leading-relaxed">
        {RESUME_PROFILE.availability}
      </p>
      <div className="mb-10 flex flex-wrap items-center justify-center gap-3 text-sm">
        <span className="border-base-content/20 text-base-content/80 flex items-center gap-2 rounded-full border px-4 py-2">
          <PiMapPin className="h-3.5 w-3.5" />
          {RESUME_PROFILE.location}
        </span>
        <a href={`mailto:${RESUME_PROFILE.email}`} className={contactChipClass}>
          <PiEnvelopeSimple className="h-3.5 w-3.5" />
          Email
        </a>
        <ContactChip
          href={RESUME_PROFILE.website}
          label="Website"
          icon={PiGlobe}
        />
        <ContactChip
          href={RESUME_PROFILE.github}
          label="GitHub"
          icon={PiGithubLogo}
        />
        <ContactChip
          href={RESUME_PROFILE.linkedin}
          label="LinkedIn"
          icon={PiLinkedinLogo}
        />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a href="/resume.pdf" className="btn btn-primary" download>
          <PiFilePdf className="h-4 w-4" />
          Download PDF
        </a>
        <a href="/projects" className="btn btn-ghost">
          <PiFolderOpen className="h-4 w-4" />
          All projects
        </a>
        <a href="/downloads" className="btn btn-ghost">
          <PiDownloadSimple className="h-4 w-4" />
          Downloads
        </a>
      </div>
    </section>

    <ExperienceSection experiences={RESUME_EXPERIENCE} />
    <SkillSection skills={RESUME_SKILLS} />
    <ProjectSection projects={RESUME_PROJECTS} />
    <EducationSection education={RESUME_EDUCATION} />
  </div>
);

ResumeView.displayName = 'ResumeView';
