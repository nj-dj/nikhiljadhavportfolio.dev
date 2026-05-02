type SkillMeterProps = {
  name: string;
  level: number;
};

export function SkillMeter({ name, level }: SkillMeterProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-4 text-sm">
        <span className="font-medium text-slate-100">{name}</span>
        <span className="text-slate-400">{level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
        <div
          className="skill-fill h-full rounded-full bg-gradient-to-r from-mint via-sky to-gold"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}
