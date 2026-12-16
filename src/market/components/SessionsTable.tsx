import { fmt } from "@/lib/format";
import type { MarketstackData } from "../interfaces/IMarketstackResponse";

export const SessionsTable = ({ bars }: { bars: MarketstackData[] }) => {
  const sessions = bars.slice(-7).reverse();

  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <h2 className="mb-4 text-sm uppercase tracking-widest text-muted-foreground">
        Últimas sesiones
      </h2>
      <table className="w-full text-sm">
        <thead className="text-left text-muted-foreground">
          <tr>
            <th className="pb-2">Fecha</th>
            <th className="pb-2">Apertura</th>
            <th className="pb-2">Cierre</th>
            <th className="pb-2 text-right">Var.</th>
          </tr>
        </thead>
        <tbody>
          {sessions.map((s) => {
            const change = ((s.close - s.open) / s.open) * 100;
            const isUp = change >= 0;

            return (
              <tr key={s.date} className="border-t border-border">
                <td className="py-2">{s.date}</td>
                <td>{s.open}</td>
                <td>{s.close}</td>
                <td
                  className={`text-right ${isUp ? "text-green-500" : "text-red-500"}`}
                >
                  {isUp ? "+" : ""}
                  {fmt(change)}%
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
};
