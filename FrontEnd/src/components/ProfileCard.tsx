import { User, Briefcase, Clock, Mail, Phone, MapPin } from 'lucide-react';
import type { ProfileData } from '../types';
import SkillTags from './SkillTags';

interface ProfileCardProps {
  profile: ProfileData;
}

export default function ProfileCard({ profile }: ProfileCardProps) {
  const infoItems = [
    { icon: Briefcase, label: 'Title', value: profile.title },
    { icon: Clock, label: 'Experience', value: `${profile.yearsOfExperience} years` },
    { icon: Mail, label: 'Email', value: profile.email },
    { icon: Phone, label: 'Phone', value: profile.phone },
    { icon: MapPin, label: 'Location', value: profile.location },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm animate-slide-up">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
          <User className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-slate-800">Extracted Profile</h3>
          <p className="text-xs text-slate-400">Information parsed from your resume</p>
        </div>
      </div>

      {/* Name */}
      <div className="mb-4 p-3 rounded-xl bg-slate-50">
        <p className="text-lg font-bold text-slate-800">{profile.name}</p>
      </div>

      {/* Info grid */}
      <div className="space-y-2.5 mb-5">
        {infoItems.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-center gap-3">
            <Icon className="w-4 h-4 text-slate-400 flex-shrink-0" />
            <span className="text-xs text-slate-400 w-20 flex-shrink-0">{label}</span>
            <span className="text-sm text-slate-700 font-medium">{value}</span>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div>
        <h4 className="text-sm font-semibold text-slate-700 mb-3">Top Skills</h4>
        <SkillTags skills={profile.topSkills} />
      </div>
    </div>
  );
}
