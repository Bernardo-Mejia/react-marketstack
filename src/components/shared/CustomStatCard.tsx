interface Props {
  label: string;
  value: string;
}

export const CustomStatCard = ({ label, value }: Props) => (
  <div className="rounded-xl border border-border bg-card p-5">
    <p className="text-sm text-muted-foreground">{label}</p>
    <p className="mt-2 text-2xl font-bold">{value}</p>
  </div>
);
