"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Download, ArrowUpDown, Search } from "lucide-react";

interface DEGData {
  gene: string;
  baseMean: number;
  log2FC: number;
  lfcSE: number;
  pValue: number;
  padj: number;
  status: string;
}

export default function DEGAnalysisView() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState<{ key: keyof DEGData; direction: "asc" | "desc" } | null>(null);

  // Generate mock DEG data
  const generateMockDEGData = (): DEGData[] => {
    const genes = [
      "TP53", "BRCA1", "MYC", "EGFR", "KRAS", "PTEN", "AKT1", "PIK3CA", "NRAS", "BRAF",
      "CDK4", "CCND1", "RB1", "CDKN2A", "MDM2", "ATM", "CHEK2", "NBN", "RAD51", "BRCA2",
      "GAPDH", "ACTB", "TUBB", "HSP90AA1", "ALB"
    ];

    return genes.map((gene) => {
      const baseMean = Math.random() * 10000;
      const log2FC = Math.random() * 8 - 4;
      const lfcSE = Math.random() * 0.5;
      const pValue = Math.random();
      const padj = pValue * (1 + Math.random());

      let status = "Not Significant";
      if (Math.abs(log2FC) > 1 && padj < 0.05) {
        status = log2FC > 0 ? "Upregulated" : "Downregulated";
      }

      return {
        gene,
        baseMean: parseFloat(baseMean.toFixed(2)),
        log2FC: parseFloat(log2FC.toFixed(3)),
        lfcSE: parseFloat(lfcSE.toFixed(3)),
        pValue: parseFloat(pValue.toFixed(6)),
        padj: parseFloat(padj.toFixed(6)),
        status,
      };
    });
  };

  const [data] = useState<DEGData[]>(generateMockDEGData());

  const handleSort = (key: keyof DEGData) => {
    let direction: "asc" | "desc" = "asc";
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const filteredAndSortedData = () => {
    let filtered = data.filter((item) =>
      item.gene.toLowerCase().includes(searchTerm.toLowerCase())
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
  };

  const displayData = filteredAndSortedData();
  const upregulated = data.filter(d => d.status === "Upregulated").length;
  const downregulated = data.filter(d => d.status === "Downregulated").length;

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
            <Button variant="outline" size="sm">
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
            <Badge variant="outline">{data.length} Total Genes</Badge>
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
                  {displayData.map((row, idx) => (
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
            Showing {displayData.length} of {data.length} genes
            {searchTerm && ` (filtered by "${searchTerm}")`}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
