interface DashboardCardProps {
  title: string;
  value: string;
  subtitle: string;
}

export default function DashboardCard({
  title,
  value,
  subtitle,
}: DashboardCardProps) {
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 hover:border-green-500 hover:-translate-y-1 transition-all duration-300">
      <h3 className="text-zinc-400 text-sm">
        {title}
      </h3>

      <h2 className="text-4xl font-bold text-white mt-4">
        {value}
      </h2>

      <p className="text-zinc-500 mt-3">
        {subtitle}
      </p>
    </div>
  );
}