import { cn } from '@/lib/utils';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ children, className }) => {
  return (
    <div className={cn('border-b', className)}>{children}</div>
  );
};

interface SectionTitleProps {
  className?: string;
  title: string;
  description?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  description,
  className,
}) => {
  return (
    <div className={cn('text-center py-12 px-4 border-b', className)}>
      <div className="max-w-xl mx-auto flex flex-col">
        <h2 className="text-2xl font-semibold">{title}</h2>
        {description && (
          <span className="text-muted-foreground mt-2">{description}</span>
        )}
      </div>
    </div>
  );
};
