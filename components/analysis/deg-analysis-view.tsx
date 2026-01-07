"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Download, ArrowUpDown, Search } from "lucide-react";
import { useData } from "@/contexts/data-context";

interface DEGData {
  gene: string;
  baseMean: number;
  log2FC: number;
  lfcSE: number;
  pValue: number;
  padj: number;
  status: string;
}

interface DEGAnalysisViewProps {
  searchQuery?: string;
}

export default function DEGAnalysisView({ searchQuery = "" }: DEGAnalysisViewProps) {
  const { data } = useData();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState<{ key: keyof DEGData; direction: "asc" | "desc" } | null>(null);

  // Process DEG data from context
  const processedData = useMemo(() => {
    if (data.degData.length === 0) return [];

    return data.degData.map((row) => {
      let status = "Not Significant";
      if (Math.abs(row.log2FoldChange) > 1 && row.padj < 0.05) {
        status = row.log2FoldChange > 0 ? "Upregulated" : "Downregulated";
      }

      return {
        gene: row.gene,
        baseMean: row.baseMean,
        log2FC: row.log2FoldChange,
        lfcSE: row.lfcSE,
        pValue: row.pvalue,
        padj: row.padj,
        status,
      };
    });
  }, [data.degData]);

  const handleSort = (key: keyof DEGData) => {
    let direction: "asc" | "desc" = "asc";
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const filteredAndSortedData = useMemo(() => {
    const query = searchQuery || searchTerm;
    let filtered = processedData.filter((item) =>
      item.gene.toLowerCase().includes(query.toLowerCase())
    );

    if (sortConfig) {
      filtered.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (typeof aValue === "string" && typeof bValue === "string") {
          return sortConfig.direction === "asc"
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);
        }

        if (typeof aValue === "number" && typeof bValue === "number") {
          return sortConfig.direction === "asc" ? aValue - bValue : bValue - aValue;
        }

        return 0;
      });
    }

    return filtered;
  }, [processedData, searchQuery, searchTerm, sortConfig]);

  const upregulated = processedData.filter(d => d.status === "Upregulated").length;
  const downregulated = processedData.filter(d => d.status === "Downregulated").length;

  const handleExport = () => {
    const csv = [
      ["Gene", "Base Mean", "log2 FC", "LFC SE", "p-value", "Adj. p-value", "Status"].join(","),
      ...filteredAndSortedData.map(row =>
        [row.gene, row.baseMean, row.log2FC, row.lfcSE, row.pValue, row.padj, row.status].join(",")
      )
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "deg_analysis_results.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (processedData.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Differential Expression Gene Analysis</CardTitle>
          <CardDescription>No DEG data available. Please upload a DEG results file.</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Differential Expression Gene Analysis</CardTitle>
            <CardDescription>
              Comprehensive table of DEG analysis results with sorting and filtering
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Summary Statistics */}
          <div className="flex gap-4">
            <Badge variant="outline">{processedData.length} Total Genes</Badge>
            <Badge variant="destructive">{upregulated} Upregulated</Badge>
            <Badge className="bg-blue-600">{downregulated} Downregulated</Badge>
          </div>

          {/* Search Bar */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search genes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* DEG Table */}
          <div className="border rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-4 py-3 text-left">
                      <button
                        onClick={() => handleSort("gene")}
                        className="flex items-center gap-1 font-semibold hover:text-primary"
                      >
                        Gene <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <button
                        onClick={() => handleSort("baseMean")}
                        className="flex items-center gap-1 font-semibold hover:text-primary"
                      >
                        Base Mean <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <button
                        onClick={() => handleSort("log2FC")}
                        className="flex items-center gap-1 font-semibold hover:text-primary"
                      >
                        log2 FC <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <button
                        onClick={() => handleSort("lfcSE")}
                        className="flex items-center gap-1 font-semibold hover:text-primary"
                      >
                        LFC SE <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <button
                        onClick={() => handleSort("pValue")}
                        className="flex items-center gap-1 font-semibold hover:text-primary"
                      >
                        p-value <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <button
                        onClick={() => handleSort("padj")}
                        className="flex items-center gap-1 font-semibold hover:text-primary"
                      >
                        Adj. p-value <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </th>
                    <th className="px-4 py-3 text-left">
                      <button
                        onClick={() => handleSort("status")}
                        className="flex items-center gap-1 font-semibold hover:text-primary"
                      >
                        Status <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAndSortedData.map((row, idx) => (
                    <tr
                      key={idx}
                      className="border-t hover:bg-muted/50 transition-colors"
                    >
                      <td className="px-4 py-3 font-medium">{row.gene}</td>
                      <td className="px-4 py-3">{row.baseMean.toFixed(2)}</td>
                      <td className={`px-4 py-3 font-semibold ${
                        row.log2FC > 1 ? "text-red-600" :
                        row.log2FC < -1 ? "text-blue-600" :
                        ""
                      }`}>
                        {row.log2FC.toFixed(3)}
                      </td>
                      <td className="px-4 py-3">{row.lfcSE.toFixed(3)}</td>
                      <td className="px-4 py-3 text-sm">{row.pValue.toExponential(2)}</td>
                      <td className="px-4 py-3 text-sm">{row.padj.toExponential(2)}</td>
                      <td className="px-4 py-3">
                        <Badge
                          variant={
                            row.status === "Upregulated" ? "destructive" :
                            row.status === "Downregulated" ? "default" :
                            "secondary"
                          }
                          className={row.status === "Downregulated" ? "bg-blue-600" : ""}
                        >
                          {row.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Results Info */}
          <div className="text-sm text-muted-foreground">
            Showing {filteredAndSortedData.length} of {processedData.length} genes
            {(searchQuery || searchTerm) && ` (filtered by "${searchQuery || searchTerm}")`}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
