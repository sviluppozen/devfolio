
import React from 'react';
import { ShieldCheck, MapPin, Link as LinkIcon, Twitter, Mail, Users } from 'lucide-react';
import { TranslationStrings } from '../types';

interface UserManifestProps {
  content: TranslationStrings['manifest'];
}

export const UserManifest: React.FC<UserManifestProps> = ({ content }) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="relative">
        <div className="w-full aspect-square border-2 border-current/10 rounded-full overflow-hidden p-1 bg-white dark:bg-black">
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" 
            alt="Identity" 
            className="w-full h-full object-cover grayscale rounded-full hover:grayscale-0 transition-all duration-700"
          />
        </div>
        <div className="absolute bottom-4 right-4 bg-emerald-500 p-2 rounded-full border-4 border-white dark:border-[#0d1117] shadow-xl">
          <ShieldCheck size={20} className="text-white" />
        </div>
      </div>

      <div className="mt-4 space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">{content.alias}</h1>
        <p className="text-xl font-light opacity-50 lowercase tracking-tight">{content.handle}</p>
      </div>

      <button className="w-full py-2 px-4 border border-current/10 bg-current/5 hover:bg-current/10 rounded-md text-sm font-semibold transition-colors mt-4">
        {content.editBtn}
      </button>

      <p className="text-sm mt-4 leading-relaxed opacity-80">
        {content.bio}
      </p>

      <div className="flex items-center gap-2 text-sm mt-4 opacity-70">
        <Users size={16} />
        <span className="font-bold">1.2k</span> {content.followers} · <span className="font-bold">45</span> {content.following}
      </div>

      <div className="space-y-2 mt-4 text-sm opacity-70">
        <div className="flex items-center gap-2">
          <MapPin size={16} /> <span>{content.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Mail size={16} /> <span className="hover:text-sky-500 cursor-pointer">alex@neural-link.io</span>
        </div>
        <div className="flex items-center gap-2">
          <LinkIcon size={16} /> <span className="text-sky-500 hover:underline cursor-pointer">neural-link.io</span>
        </div>
        <div className="flex items-center gap-2">
          <Twitter size={16} /> <span className="hover:text-sky-500 cursor-pointer">@rivera_ops</span>
        </div>
      </div>

      <div className="pt-6 border-t border-current/10 mt-6">
        <h3 className="text-xs font-bold uppercase tracking-widest opacity-40 mb-3">{content.badgesTitle}</h3>
        <div className="flex flex-wrap gap-2">
          {['CISSP', 'OSCP', 'AWS-SEC', 'CISA'].map(badge => (
            <div key={badge} className="w-8 h-8 bg-current/5 border border-current/10 flex items-center justify-center rounded-sm group relative cursor-help">
              <span className="text-[8px] font-bold opacity-40 group-hover:opacity-100">{badge[0]}</span>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 bg-black text-white text-[8px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity mb-2 whitespace-nowrap">
                {badge} {content.badgeStatus}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
