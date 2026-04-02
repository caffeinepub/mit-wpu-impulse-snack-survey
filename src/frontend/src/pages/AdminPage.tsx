import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Download, LogOut } from "lucide-react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useResponses } from "../hooks/useQueries";

const SKELETON_ROWS = ["sk1", "sk2", "sk3", "sk4", "sk5"];

function parseResponseData(data: string) {
  try {
    return JSON.parse(data);
  } catch {
    return {};
  }
}

export function AdminPage() {
  const { data: responses, isLoading } = useResponses();
  const { clear, identity } = useInternetIdentity();

  const handleExportCSV = () => {
    if (!responses || responses.length === 0) return;
    const headers = [
      "Full Name",
      "Contact",
      "A1",
      "A2",
      "A3",
      "A4",
      "A5",
      "A7",
      "IBT1",
      "IBT2",
      "IBT3",
      "IBT4",
      "IBT5",
      "C1",
      "C2",
      "C3",
      "C5",
      "C6",
    ];
    const rows = responses.map((r) => {
      const d = parseResponseData(r.responseData);
      return [
        r.fullName,
        r.contact,
        d.a1 ?? "",
        d.a2 ?? "",
        d.a3 ?? "",
        d.a4 ?? "",
        d.a5 ?? "",
        d.a7 ?? "",
        d.IBT1 ?? "",
        d.IBT2 ?? "",
        d.IBT3 ?? "",
        d.IBT4 ?? "",
        d.IBT5 ?? "",
        d.c1 ?? "",
        d.c2 ?? "",
        d.c3 ?? "",
        d.c5 ?? "",
        d.c6 ?? "",
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",");
    });
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "survey_responses.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="animate-fade-in">
      <div className="bg-card rounded-lg border border-border shadow-card overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-border bg-secondary/30 flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-foreground text-base">
              Survey Responses
            </h2>
            {identity && (
              <p className="text-xs text-muted-foreground mt-0.5">
                Admin: {identity.getPrincipal().toString().slice(0, 12)}…
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              {responses?.length ?? 0} responses
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportCSV}
              disabled={!responses || responses.length === 0}
              data-ocid="admin.secondary_button"
            >
              <Download className="w-4 h-4 mr-1" />
              Export CSV
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={clear}
              data-ocid="admin.delete_button"
            >
              <LogOut className="w-4 h-4 mr-1" />
              Logout
            </Button>
          </div>
        </div>

        {/* Table */}
        {isLoading ? (
          <div className="p-6 space-y-3" data-ocid="admin.loading_state">
            {SKELETON_ROWS.map((key) => (
              <Skeleton key={key} className="h-10 w-full" />
            ))}
          </div>
        ) : !responses || responses.length === 0 ? (
          <div className="p-12 text-center" data-ocid="admin.empty_state">
            <p className="text-muted-foreground">No responses yet.</p>
          </div>
        ) : (
          <ScrollArea className="w-full">
            <div data-ocid="admin.table">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="min-w-[40px]">#</TableHead>
                    <TableHead className="min-w-[160px]">Full Name</TableHead>
                    <TableHead className="min-w-[180px]">Contact</TableHead>
                    <TableHead className="min-w-[120px]">A1 (Role)</TableHead>
                    <TableHead className="min-w-[120px]">
                      A2 (Accommodation)
                    </TableHead>
                    <TableHead className="min-w-[100px]">A3 (Age)</TableHead>
                    <TableHead className="min-w-[80px]">A4 (Gender)</TableHead>
                    <TableHead className="min-w-[80px]">A5 (Income)</TableHead>
                    <TableHead className="min-w-[100px]">
                      A7 (Frequency)
                    </TableHead>
                    <TableHead className="min-w-[160px]">C1 (Item)</TableHead>
                    <TableHead className="min-w-[80px]">C2 (Price)</TableHead>
                    <TableHead className="min-w-[120px]">C3 (Time)</TableHead>
                    <TableHead className="min-w-[100px]">
                      C5 (Feeling)
                    </TableHead>
                    <TableHead className="min-w-[100px]">C6 (Repeat)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {responses.map((r, idx) => {
                    const d = parseResponseData(r.responseData);
                    const rowKey = `${r.fullName}-${idx}`;
                    return (
                      <TableRow
                        key={rowKey}
                        data-ocid={`admin.row.item.${idx + 1}`}
                      >
                        <TableCell className="font-mono text-xs text-muted-foreground">
                          {idx + 1}
                        </TableCell>
                        <TableCell className="font-medium">
                          {r.fullName}
                        </TableCell>
                        <TableCell className="text-muted-foreground text-sm">
                          {r.contact}
                        </TableCell>
                        <TableCell className="text-sm">{d.a1 ?? "—"}</TableCell>
                        <TableCell className="text-sm">{d.a2 ?? "—"}</TableCell>
                        <TableCell className="text-sm">{d.a3 ?? "—"}</TableCell>
                        <TableCell className="text-sm">{d.a4 ?? "—"}</TableCell>
                        <TableCell className="text-sm">{d.a5 ?? "—"}</TableCell>
                        <TableCell className="text-sm">{d.a7 ?? "—"}</TableCell>
                        <TableCell className="text-sm">{d.c1 ?? "—"}</TableCell>
                        <TableCell className="text-sm">
                          {d.c2 ? `Rs.${d.c2}` : "—"}
                        </TableCell>
                        <TableCell className="text-sm">{d.c3 ?? "—"}</TableCell>
                        <TableCell className="text-sm">{d.c5 ?? "—"}</TableCell>
                        <TableCell className="text-sm">{d.c6 ?? "—"}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </ScrollArea>
        )}
      </div>
    </div>
  );
}
