import { cn } from '@/lib/utils';
import { Brain } from 'lucide-react';

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className, size = 24, showText = false }) => {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div 
        className="rounded-lg bg-primary/10 flex items-center justify-center"
        style={{ width: size + 8, height: size + 8 }}
      >
        <Brain className="text-primary" style={{ width: size, height: size }} />
      </div>
      {showText && <span className="font-semibold text-lg">AI Literacy</span>}
    </div>
  );
};
