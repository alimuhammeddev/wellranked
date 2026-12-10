import type { ReactNode } from "react";

/** Responsive article table: dark header row, scrolls sideways on small screens. */
export default function DataTable({
  headers,
  rows,
  caption,
}: {
  headers: string[];
  rows: ReactNode[][];
  caption?: ReactNode;
}) {
  return (
    <figure className="not-prose my-8">
      <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-white">
        <table className="w-full min-w-[620px] border-collapse text-left">
          <thead>
            <tr className="bg-ink text-white">
              {headers.map((header) => (
                <th className="px-5 py-4 text-sm font-semibold" key={header} scope="col">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr className="border-t border-ink/8 even:bg-paper/60" key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td
                    className={`px-5 py-4 align-top ${cellIndex === 0 ? "font-medium text-ink" : ""}`}
                    key={cellIndex}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && (
        <figcaption className="mt-3 text-sm leading-relaxed text-muted">{caption}</figcaption>
      )}
    </figure>
  );
}
