import type { FC, ReactNode } from 'react';
import {
  PiArrowRight,
  PiBookOpen,
  PiBriefcase,
  PiCpu,
  PiFolderOpen,
} from 'react-icons/pi';
import type {
  ResumeEducation,
  ResumeExperience,
  ResumeProject,
  ResumeSkillGroup,
} from './data';
import { ResumeEntry } from './ResumeEntry';

const SectionHeading: FC<{
  icon: ReactNode;
  title: string;
  eyebrow: string;
}> = ({ icon, title, eyebrow }) => (
  <div className="mb-6 flex items-center gap-4">
    <div className="bg-primary/10 text-primary flex h-10 w-10 items-center justify-center rounded-xl">
      {icon}
    </div>
    <div>
      <p className="text-primary text-xs tracking-[0.2em] uppercase">
        {eyebrow}
      </p>
      <h2 className="text-xl">{title}</h2>
    </div>
  </div>
);

export const ExperienceSection: FC<{
  experiences: ResumeExperience[];
}> = ({ experiences }) => (
  <section id="experience" className="py-10">
    <SectionHeading
      icon={<PiBriefcase className="h-5 w-5" />}
      title="Work experience"
      eyebrow="Experience"
    />
    <div className="divide-base-content/10 flex flex-col divide-y">
      {experiences.map((exp) => (
        <ResumeEntry
          key={`${exp.role}-${exp.company}`}
          title={exp.role}
          subtitle={exp.company}
          period={exp.period}
          location={exp.location}
          summary={exp.summary}
          highlights={exp.highlights}
        />
      ))}
    </div>
  </section>
);

export const ProjectSection: FC<{
  projects: ResumeProject[];
}> = ({ projects }) => (
  <section id="projects" className="py-10">
    <SectionHeading
      icon={<PiFolderOpen className="h-5 w-5" />}
      title="Selected projects"
      eyebrow="Projects"
    />
    <div className="divide-base-content/10 flex flex-col divide-y">
      {projects.map((project) => (
        <ResumeEntry
          key={project.name}
          title={project.name}
          summary={project.description}
          highlights={project.highlights}
          href={project.url}
          hrefLabel="GitHub"
        />
      ))}
    </div>
    <a
      href="/projects"
      className="text-primary hover:text-primary/80 mt-6 inline-flex items-center gap-1 text-sm transition-colors">
      View all projects
      <PiArrowRight className="h-3.5 w-3.5" />
    </a>
  </section>
);

export const SkillSection: FC<{
  skills: ResumeSkillGroup[];
}> = ({ skills }) => (
  <section id="skills" className="py-10">
    <SectionHeading
      icon={<PiCpu className="h-5 w-5" />}
      title="Skills &amp; tools"
      eyebrow="Expertise"
    />
    <div className="divide-base-content/10 flex flex-col divide-y">
      {skills.map((group) => (
        <div
          key={group.label}
          className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-10">
          <p className="text-base-content/90 w-36 shrink-0 text-sm font-medium">
            {group.label}
          </p>
          <p className="text-base-content/90 text-sm leading-relaxed">
            {group.skills.join(' · ')}
          </p>
        </div>
      ))}
    </div>
  </section>
);

export const EducationSection: FC<{
  education: ResumeEducation[];
}> = ({ education }) => (
  <section id="education" className="py-10">
    <SectionHeading
      icon={<PiBookOpen className="h-5 w-5" />}
      title="Education"
      eyebrow="Education"
    />
    <div className="divide-base-content/10 flex flex-col divide-y">
      {education.map((item) => (
        <ResumeEntry
          key={`${item.degree}-${item.school}`}
          title={item.degree}
          subtitle={item.school}
          subtitleTone="muted"
          period={item.period}
          location={item.location}
          highlights={item.highlights}
        />
      ))}
    </div>
  </section>
);
