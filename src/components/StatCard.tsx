type StatCardProps = { label: string; value: number; detail: string };

export default function StatCard({ label, value, detail }: StatCardProps) {
  return <section className="card stat"><small>{label}</small><h2>{value}</h2><p>{detail}</p></section>;
}
