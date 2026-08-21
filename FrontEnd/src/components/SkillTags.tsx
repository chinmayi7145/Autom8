interface SkillTagsProps {
  skills: string[];
  variant?: 'default' | 'compact';
}

export default function SkillTags({ skills, variant = 'default' }: SkillTagsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span
          key={skill}
          className={`inline-flex items-center font-medium rounded-lg transition-colors ${
            variant === 'compact'
              ? 'text-xs px-2 py-1 bg-slate-100 text-slate-600'
              : 'text-xs px-3 py-1.5 bg-indigo-50 text-indigo-700 border border-indigo-100'
          }`}
        >
          {skill}
        </span>
      ))}
    </div>
  );
}
