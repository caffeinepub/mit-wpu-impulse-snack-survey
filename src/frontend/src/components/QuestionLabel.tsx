interface QuestionLabelProps {
  code: string;
  question: string;
  required?: boolean;
}

export function QuestionLabel({
  code,
  question,
  required = true,
}: QuestionLabelProps) {
  return (
    <div className="mb-3">
      <p className="block text-sm font-medium text-foreground">
        <span className="font-mono text-xs font-bold text-primary mr-2">
          {code}.
        </span>
        <span>{question}</span>
        {required && <span className="text-destructive ml-1 text-sm">*</span>}
      </p>
    </div>
  );
}
