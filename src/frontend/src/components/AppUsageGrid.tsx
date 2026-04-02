const APPS = ["Swiggy Instamart", "Zepto", "Blinkit", "Zomato", "Other"];
const FREQUENCIES = [
  "Never",
  "Rarely",
  "Occasionally",
  "Frequently",
  "Very Frequently",
];

interface AppUsageGridProps {
  values: Record<string, string>;
  onChange: (app: string, freq: string) => void;
}

export function AppUsageGrid({ values, onChange }: AppUsageGridProps) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr>
            <th
              className="text-left py-2 pr-4 font-medium text-muted-foreground"
              style={{ minWidth: 160 }}
            >
              App
            </th>
            {FREQUENCIES.map((freq) => (
              <th
                key={freq}
                className="text-center py-2 px-2 font-semibold text-foreground text-xs"
                style={{ minWidth: 90 }}
              >
                {freq}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {APPS.map((app, idx) => (
            <tr
              key={app}
              className={`border-t border-border ${idx % 2 === 1 ? "bg-muted/40" : ""}`}
            >
              <td className="py-3 pr-4 font-medium align-middle">{app}</td>
              {FREQUENCIES.map((freq) => (
                <td key={freq} className="text-center py-3 px-2 align-middle">
                  <label className="flex items-center justify-center cursor-pointer">
                    <input
                      type="radio"
                      name={`app_${app}`}
                      value={freq}
                      checked={values[app] === freq}
                      onChange={() => onChange(app, freq)}
                      className="w-4 h-4 accent-primary cursor-pointer"
                      aria-label={`${app} - ${freq}`}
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
