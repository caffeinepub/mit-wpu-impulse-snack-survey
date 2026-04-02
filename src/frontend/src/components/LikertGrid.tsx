interface LikertItem {
  code: string;
  statement: string;
  optional?: boolean;
}

interface LikertGridProps {
  items: LikertItem[];
  values: Record<string, number>;
  onChange: (code: string, value: number) => void;
  labels?: string[];
  scaleMin?: number;
  scaleMax?: number;
  minLabel?: string;
  maxLabel?: string;
}

export function LikertGrid({
  items,
  values,
  onChange,
  labels,
  scaleMin = 1,
  scaleMax = 5,
  minLabel,
  maxLabel,
}: LikertGridProps) {
  const scale = Array.from(
    { length: scaleMax - scaleMin + 1 },
    (_, i) => scaleMin + i,
  );
  const defaultLabels = labels ?? scale.map(String);

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr>
            <th
              className="text-left py-2 pr-4 font-medium text-muted-foreground w-full"
              style={{ minWidth: 200 }}
            >
              Statement
            </th>
            {scale.map((val, idx) => (
              <th
                key={val}
                className="text-center py-2 px-2 font-semibold text-foreground"
                style={{ minWidth: 52 }}
              >
                <div>{val}</div>
                {defaultLabels[idx] && (
                  <div className="text-xs font-normal text-muted-foreground whitespace-nowrap">
                    {defaultLabels[idx]}
                  </div>
                )}
              </th>
            ))}
          </tr>
          {(minLabel || maxLabel) && (
            <tr>
              <td />
              <td
                colSpan={Math.floor(scale.length / 2)}
                className="text-left text-xs text-muted-foreground pb-1"
              >
                {minLabel}
              </td>
              <td />
              <td
                colSpan={Math.floor(scale.length / 2)}
                className="text-right text-xs text-muted-foreground pb-1"
              >
                {maxLabel}
              </td>
            </tr>
          )}
        </thead>
        <tbody>
          {items.map((item, rowIdx) => (
            <tr
              key={item.code}
              className={`likert-row border-t border-border ${
                rowIdx % 2 === 1 ? "bg-muted/40" : ""
              }`}
            >
              <td className="py-3 pr-4 align-middle">
                <span className="inline-block font-mono text-xs text-primary mr-2 font-semibold">
                  {item.code}
                </span>
                <span className="text-foreground">{item.statement}</span>
                {item.optional && (
                  <span className="ml-2 text-xs text-muted-foreground italic">
                    (optional)
                  </span>
                )}
              </td>
              {scale.map((val) => (
                <td key={val} className="text-center py-3 px-2 align-middle">
                  <label className="flex items-center justify-center cursor-pointer">
                    <input
                      type="radio"
                      name={item.code}
                      value={val}
                      checked={values[item.code] === val}
                      onChange={() => onChange(item.code, val)}
                      className="w-4 h-4 accent-primary cursor-pointer"
                      aria-label={`${item.code} - ${val}`}
                    />
                  </label>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
