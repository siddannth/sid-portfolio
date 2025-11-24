interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ number, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-16">
      <span className="text-gold text-sm font-semibold tracking-widest">{number}</span>
      <h1 className="text-4xl md:text-5xl font-bold mt-3">{title}</h1>
      {subtitle && (
        <p className="text-gray-400 text-lg mt-4 max-w-2xl">{subtitle}</p>
      )}
    </div>
  );
}
