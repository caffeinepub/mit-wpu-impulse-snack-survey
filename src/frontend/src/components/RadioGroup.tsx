interface RadioOption {
  value: string;
  label: string;
}

interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  "data-ocid"?: string;
}

export function RadioGroup({
  name,
  options,
  value,
  onChange,
  "data-ocid": dataOcid,
}: RadioGroupProps) {
  return (
    <div className="flex flex-col gap-2" data-ocid={dataOcid}>
      {options.map((opt) => (
        <label
          key={opt.value}
          className={`flex items-center gap-3 p-3 rounded-md border cursor-pointer transition-all ${
            value === opt.value
              ? "border-primary bg-primary/5 text-foreground"
              : "border-border bg-card hover:border-primary/50 hover:bg-accent/30"
          }`}
        >
          <input
            type="radio"
            name={name}
            value={opt.value}
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
            className="w-4 h-4 accent-primary"
          />
          <span className="text-sm font-medium">{opt.label}</span>
        </label>
      ))}
    </div>
  );
}
