"use client";

interface TableProps {
  headers: string[];
  rows: (string | React.ReactNode)[][];
  highlightCol?: number;
}

export function Table({ headers, rows, highlightCol }: TableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border my-6">
      <table className="research-table">
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className={
                    ci === highlightCol
                      ? "!text-accent !font-semibold"
                      : ""
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
