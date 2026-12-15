// import { createFileRoute, useNavigate } from "@tanstack/react-router";
// import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
// import { z } from "zod";
// import { useState, type FormEvent } from "react";
// import {
//   Area,
//   AreaChart,
//   Bar,
//   BarChart,
//   CartesianGrid,
//   ResponsiveContainer,
//   Tooltip,
//   XAxis,
//   YAxis,
// } from "recharts";
// import { format } from "date-fns";
// import { es } from "date-fns/locale";
// import { CalendarIcon } from "lucide-react";
// import { Calendar } from "@/components/ui/calendar";
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover";
// import { getEod } from "../lib/market.functions";

// const SYMBOLS = ["AAPL", "MSFT", "NVDA", "TSLA", "AMZN", "GOOGL"];

// const DATE = /^\d{4}-\d{2}-\d{2}$/;
// const validDate = (v: string | undefined) =>
//   v && DATE.test(v) ? v : undefined;
// const toDate = (v: string) => {
//   const [y = 1970, m = 1, d = 1] = v.split("-").map(Number);
//   return new Date(y, m - 1, d);
// };

// const eodQuery = (
//   symbol: string,
//   from: string | undefined,
//   to: string | undefined,
// ) =>
//   queryOptions({
//     queryKey: ["eod", symbol, from ?? null, to ?? null],
//     queryFn: () =>
//       getEod({
//         data: { symbol, ...(from ? { from } : {}), ...(to ? { to } : {}) },
//       }),
//     staleTime: 5 * 60_000,
//   });

// export const Route = createFileRoute("/")({
//   validateSearch: z.object({
//     s: z.string().default("AAPL").catch("AAPL"),
//     from: z.string().optional(),
//     to: z.string().optional(),
//   }),
//   loaderDeps: ({ search }) => ({
//     s: search.s,
//     from: validDate(search.from),
//     to: validDate(search.to),
//   }),
//   loader: ({ context, deps }) =>
//     context.queryClient.ensureQueryData(eodQuery(deps.s, deps.from, deps.to)),
//   head: () => ({
//     meta: [
//       { title: "Ticker — Panel bursátil con Marketstack" },
//       {
//         name: "description",
//         content:
//           "Gráficas de precios y volumen de acciones con datos de la API de Marketstack.",
//       },
//       {
//         property: "og:title",
//         content: "Ticker — Panel bursátil con Marketstack",
//       },
//       {
//         property: "og:description",
//         content:
//           "Gráficas de precios y volumen de acciones con datos de Marketstack.",
//       },
//       { property: "og:type", content: "website" },
//       { name: "twitter:card", content: "summary_large_image" },
//     ],
//   }),
//   errorComponent: () => (
//     <p className="p-10 text-center text-muted-foreground">
//       No se pudo cargar el panel.
//     </p>
//   ),
//   notFoundComponent: () => <p className="p-10 text-center">No encontrado</p>,
//   component: Index,
// });

// const fmt = (n: number) =>
//   n.toLocaleString("es-MX", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   });

// function Index() {
//   const search = Route.useSearch();
//   const s = search.s;
//   const from = validDate(search.from);
//   const to = validDate(search.to);
//   const navigate = useNavigate({ from: "/" });
//   const { data } = useSuspenseQuery(eodQuery(s, from, to));
//   const [input, setInput] = useState("");
//   const bars = data.bars;
//   const last = bars[bars.length - 1];
//   const first = bars[0];
//   const change =
//     last && first ? ((last.close - first.close) / first.close) * 100 : 0;
//   const up = change >= 0;
//   const hi = Math.max(...bars.map((b) => b.high));
//   const lo = Math.min(...bars.map((b) => b.low));
//   const avgVol = bars.reduce((a, b) => a + b.volume, 0) / (bars.length || 1);

//   const go = (sym: string) =>
//     navigate({
//       to: ".",
//       search: (prev) => ({ ...prev, s: sym.toUpperCase() }),
//     });
//   const setRange = (key: "from" | "to", value: string | undefined) =>
//     navigate({
//       to: ".",
//       search: (prev) => {
//         const next = {
//           s: prev.s,
//           from: validDate(prev.from),
//           to: validDate(prev.to),
//           [key]: value,
//         };
//         return {
//           s: next.s,
//           ...(next.from ? { from: next.from } : {}),
//           ...(next.to ? { to: next.to } : {}),
//         };
//       },
//     });
//   const clearRange = () =>
//     navigate({ to: ".", search: (prev) => ({ s: prev.s }) });
//   const submit = (e: FormEvent) => {
//     e.preventDefault();
//     if (/^[A-Za-z.\-]{1,10}$/.test(input.trim())) {
//       go(input.trim());
//       setInput("");
//     }
//   };

//   return (
//     <main className="min-h-screen bg-background text-foreground font-mono">
//       <div className="mx-auto max-w-6xl px-5 py-10">
//         <header className="flex flex-col gap-6 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
//           <div>
//             <p className="text-xs uppercase tracking-[0.3em] text-primary">
//               ● Ticker / Marketstack API
//             </p>
//             <h1 className="mt-2 font-display text-5xl font-bold tracking-tight">
//               Panel bursátil
//             </h1>
//           </div>
//           <div className="flex flex-wrap items-center gap-2">
//             <form onSubmit={submit} className="flex gap-2">
//               <input
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//                 placeholder="Símbolo, ej. META"
//                 aria-label="Buscar símbolo"
//                 className="w-48 rounded-md border border-input bg-card px-3 py-2 text-sm uppercase outline-hidden focus:border-primary"
//               />
//               <button className="rounded-md bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">
//                 Ver
//               </button>
//             </form>
//             <DateField
//               label="Fecha de inicio"
//               placeholder="Inicio"
//               value={from}
//               max={to}
//               onChange={(v) => setRange("from", v)}
//             />
//             <DateField
//               label="Fecha de fin"
//               placeholder="Fin"
//               value={to}
//               min={from}
//               onChange={(v) => setRange("to", v)}
//             />
//             {(from || to) && (
//               <button
//                 type="button"
//                 onClick={clearRange}
//                 className="px-2 py-2 text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
//               >
//                 Limpiar fechas
//               </button>
//             )}
//           </div>
//         </header>

//         <nav className="mt-6 flex flex-wrap gap-2">
//           {SYMBOLS.map((sym) => (
//             <button
//               key={sym}
//               onClick={() => go(sym)}
//               className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${sym === data.symbol ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}
//             >
//               {sym}
//             </button>
//           ))}
//         </nav>

//         {(data.demo || data.error) && (
//           <p className="mt-4 rounded-md border border-border bg-card px-4 py-2 text-xs text-muted-foreground">
//             {data.error ??
//               "Modo demostración: datos de ejemplo hasta conectar la clave de Marketstack."}
//           </p>
//         )}

//         {last ? (
//           <>
//             <section className="mt-8 grid gap-4 md:grid-cols-[2fr_1fr_1fr_1fr]">
//               <div className="rounded-xl border border-border bg-card p-5">
//                 <p className="text-sm text-muted-foreground">
//                   {data.symbol} · cierre {last.date}
//                 </p>
//                 <p className="mt-1 font-display text-4xl font-bold">
//                   ${fmt(last.close)}
//                 </p>
//                 <p className={`mt-1 text-sm ${up ? "text-up" : "text-down"}`}>
//                   {up ? "▲" : "▼"} {fmt(Math.abs(change))}% en {bars.length}{" "}
//                   sesiones
//                 </p>
//               </div>
//               <Stat label="Máximo" value={`$${fmt(hi)}`} />
//               <Stat label="Mínimo" value={`$${fmt(lo)}`} />
//               <Stat
//                 label="Vol. promedio"
//                 value={`${(avgVol / 1e6).toFixed(1)}M`}
//               />
//             </section>

//             <section className="mt-6 rounded-xl border border-border bg-card p-5">
//               <h2 className="mb-4 text-sm uppercase tracking-widest text-muted-foreground">
//                 Precio de cierre
//               </h2>
//               <div className="h-80">
//                 <ResponsiveContainer>
//                   <AreaChart data={bars}>
//                     <defs>
//                       <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
//                         <stop
//                           offset="0%"
//                           stopColor="var(--primary)"
//                           stopOpacity={0.4}
//                         />
//                         <stop
//                           offset="100%"
//                           stopColor="var(--primary)"
//                           stopOpacity={0}
//                         />
//                       </linearGradient>
//                     </defs>
//                     <CartesianGrid stroke="var(--border)" vertical={false} />
//                     <XAxis
//                       dataKey="date"
//                       stroke="var(--muted-foreground)"
//                       fontSize={11}
//                       tickFormatter={(d: string) => d.slice(5)}
//                     />
//                     <YAxis
//                       stroke="var(--muted-foreground)"
//                       fontSize={11}
//                       domain={["auto", "auto"]}
//                       width={60}
//                     />
//                     <Tooltip
//                       contentStyle={{
//                         background: "var(--popover)",
//                         border: "1px solid var(--border)",
//                         color: "var(--foreground)",
//                       }}
//                     />
//                     <Area
//                       type="monotone"
//                       dataKey="close"
//                       name="Cierre"
//                       stroke="var(--primary)"
//                       strokeWidth={2}
//                       fill="url(#g)"
//                     />
//                   </AreaChart>
//                 </ResponsiveContainer>
//               </div>
//             </section>

//             <section className="mt-6 grid gap-6 lg:grid-cols-2">
//               <div className="rounded-xl border border-border bg-card p-5">
//                 <h2 className="mb-4 text-sm uppercase tracking-widest text-muted-foreground">
//                   Volumen
//                 </h2>
//                 <div className="h-56">
//                   <ResponsiveContainer>
//                     <BarChart data={bars}>
//                       <XAxis dataKey="date" hide />
//                       <YAxis
//                         stroke="var(--muted-foreground)"
//                         fontSize={11}
//                         tickFormatter={(v: number) =>
//                           `${(v / 1e6).toFixed(0)}M`
//                         }
//                         width={50}
//                       />
//                       <Tooltip
//                         contentStyle={{
//                           background: "var(--popover)",
//                           border: "1px solid var(--border)",
//                           color: "var(--foreground)",
//                         }}
//                       />
//                       <Bar
//                         dataKey="volume"
//                         name="Volumen"
//                         fill="var(--chart-2)"
//                       />
//                     </BarChart>
//                   </ResponsiveContainer>
//                 </div>
//               </div>
//               <div className="rounded-xl border border-border bg-card p-5">
//                 <h2 className="mb-4 text-sm uppercase tracking-widest text-muted-foreground">
//                   Últimas sesiones
//                 </h2>
//                 <table className="w-full text-sm">
//                   <thead className="text-muted-foreground">
//                     <tr className="text-left">
//                       <th className="pb-2">Fecha</th>
//                       <th>Apertura</th>
//                       <th>Cierre</th>
//                       <th className="text-right">Var.</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {bars
//                       .slice(-7)
//                       .reverse()
//                       .map((b) => {
//                         const v = ((b.close - b.open) / b.open) * 100;
//                         return (
//                           <tr key={b.date} className="border-t border-border">
//                             <td className="py-2">{b.date}</td>
//                             <td>{fmt(b.open)}</td>
//                             <td>{fmt(b.close)}</td>
//                             <td
//                               className={`text-right ${v >= 0 ? "text-up" : "text-down"}`}
//                             >
//                               {v >= 0 ? "+" : ""}
//                               {v.toFixed(2)}%
//                             </td>
//                           </tr>
//                         );
//                       })}
//                   </tbody>
//                 </table>
//               </div>
//             </section>
//           </>
//         ) : (
//           <p className="mt-10 text-muted-foreground">
//             Sin datos para {data.symbol}.
//           </p>
//         )}

//         <footer className="mt-10 text-xs text-muted-foreground">
//           Datos de fin de día vía Marketstack · Proyecto de portafolio
//         </footer>
//       </div>
//     </main>
//   );
// }

// function Stat({ label, value }: { label: string; value: string }) {
//   return (
//     <div className="rounded-xl border border-border bg-card p-5">
//       <p className="text-sm text-muted-foreground">{label}</p>
//       <p className="mt-2 font-display text-2xl font-bold">{value}</p>
//     </div>
//   );
// }

// function DateField({
//   label,
//   placeholder,
//   value,
//   min,
//   max,
//   onChange,
// }: {
//   label: string;
//   placeholder: string;
//   value: string | undefined;
//   min?: string | undefined;
//   max?: string | undefined;
//   onChange: (v: string | undefined) => void;
// }) {
//   const [open, setOpen] = useState(false);
//   const selected = value ? toDate(value) : undefined;
//   return (
//     <Popover open={open} onOpenChange={setOpen}>
//       <PopoverTrigger asChild>
//         <button
//           type="button"
//           aria-label={label}
//           className={`flex w-40 items-center gap-2 rounded-md border border-input bg-card px-3 py-2 text-left text-sm outline-hidden focus:border-primary ${selected ? "" : "text-muted-foreground"}`}
//         >
//           <CalendarIcon className="size-4 shrink-0" />
//           <span className="truncate">
//             {selected
//               ? format(selected, "d MMM yyyy", { locale: es })
//               : placeholder}
//           </span>
//         </button>
//       </PopoverTrigger>
//       <PopoverContent className="w-auto p-0" align="end">
//         <Calendar
//           mode="single"
//           locale={es}
//           autoFocus
//           className="pointer-events-auto p-3"
//           {...(selected ? { selected, defaultMonth: selected } : {})}
//           disabled={(d) =>
//             d > new Date() ||
//             (min ? d < toDate(min) : false) ||
//             (max ? d > toDate(max) : false)
//           }
//           onSelect={(d) => {
//             onChange(d ? format(d, "yyyy-MM-dd") : undefined);
//             setOpen(false);
//           }}
//         />
//       </PopoverContent>
//     </Popover>
//   );
// }
