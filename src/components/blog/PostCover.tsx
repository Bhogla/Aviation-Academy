import { Plane, Stethoscope, Shield } from 'lucide-react';
import type { BlogPost } from '@/data/blog';
import { cn } from '@/lib/cn';

const ICON = { 'Pilot Training': Plane, Medicals: Stethoscope, Defence: Shield } as const;
const BG = {
  'Pilot Training': 'var(--grad-altitude)',
  Medicals: 'linear-gradient(135deg, #0277BD 0%, #183961 100%)',
  Defence: 'linear-gradient(135deg, #0F1E33 0%, #183961 60%, #0277BD 100%)',
} as const;

/** Illustrated cover for a post (no stock photos). */
export default function PostCover({ post, className, large = false }: { post: BlogPost; className?: string; large?: boolean }) {
  const Icon = ICON[post.category];
  return (
    <div className={cn('relative isolate overflow-hidden', className)} style={{ background: BG[post.category] }} aria-hidden>
      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[28px] border-white/5" />
      <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full border border-dashed border-white/15" />
      <svg className="absolute inset-x-0 bottom-0 h-1/2 w-full" viewBox="0 0 400 100" preserveAspectRatio="none">
        <path d="M0 80 C 100 40, 200 100, 400 30" stroke="rgba(255,255,255,.18)" strokeWidth="2" strokeDasharray="6 8" fill="none" />
      </svg>
      <div className={cn('absolute flex items-center justify-center rounded-full bg-white/10 backdrop-blur', large ? 'left-8 top-8 h-16 w-16' : 'left-6 top-6 h-12 w-12')}>
        <Icon size={large ? 28 : 22} className="text-sky-200" />
      </div>
      <p className={cn('absolute font-mono uppercase tracking-[0.2em] text-sky-200/80', large ? 'bottom-8 left-8 text-xs' : 'bottom-5 left-6 text-[10px]')}>
        {post.category}
      </p>
    </div>
  );
}
