"use client";

import { useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download } from "lucide-react";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from "recharts";
import { useData } from "@/contexts/data-context";

interface MAPlotViewProps {
  searchQuery?: string;
}

export default function MAPlotView({ searchQuery = "" }: MAPlotViewProps) {
  const { data } = useData();

  const processedData = useMemo(() => {
    if (data.degData.length === 0) return [];

    const maData = data.degData.map((row) => {
      const avgExpression = row.baseMean > 0 ? Math.log2(row.baseMean) : 0;
      const log2FC = row.log2FoldChange;

      let significance = "NS";
      if (Math.abs(log2FC) > 1 && row.padj < 0.05) {
        significance = log2FC > 0 ? "Up" : "Down";
      }

      return {
        gene: row.gene,
        avgExpression: parseFloat(avgExpression.toFixed(2)),
        log2FC: parseFloat(log2FC.toFixed(2)),
        pValue: row.pvalue,
        padj: row.padj,
        significance,
      };
    });

    // Filter by search query
    if (searchQuery) {
      return maData.filter(item =>
        item.gene.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return maData;
  }, [data.degData, searchQuery]);

  const upregulated = processedData.filter(d => d.significance === "Up").length;
  const downregulated = processedData.filter(d => d.significance === "Down").length;

  const getColor = (significance: string) => {
    switch (significance) {
      case "Up":
        return "#dc2626";
      case "Down":
        return "#2563eb";
      default:
        return "#9ca3af";
    }
  };

  const handleExport = () => {
    const csv = [
      ["Gene", "Avg Expression (log2)", "log2FC", "p-value", "Adj. p-value", "Significance"].join(","),
      ...processedData.map(row =>
        [row.gene, row.avgExpression, row.log2FC, row.pValue, row.padj, row.significance].join(",")
      )
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ma_plot_data.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (processedData.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>MA Plot</CardTitle>
          <CardDescription>
            {data.degData.length === 0
              ? "No DEG data available. Please upload a DEG results file."
              : `No genes match the search query "${searchQuery}"`}
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>MA Plot</CardTitle>
            <CardDescription>
              Mean expression vs log2 fold change across all genes
              {searchQuery && ` (filtered by "${searchQuery}")`}
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Thresholds */}
          <div className="flex gap-2 flex-wrap">
            <Badge variant="outline">|log2FC| &gt; 1</Badge>
            <Badge variant="outline">p-value &lt; 0.05</Badge>
            <Badge variant="destructive">{upregulated} Upregulated</Badge>
            <Badge className="bg-blue-600">{downregulated} Downregulated</Badge>
            {searchQuery && <Badge variant="secondary">Showing {processedData.length} genes</Badge>}
          </div>

          {/* MA Plot */}
          <div className="border rounded-lg p-4 bg-white dark:bg-gray-950">
            <ResponsiveContainer width="100%" height={500}>
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  type="number"
                  dataKey="avgExpression"
                  name="Average Expression"
                  label={{ value: "Average Expression (log2)", position: "insideBottom", offset: -10 }}
                  domain={[0, "auto"]}
                />
                <YAxis
                  type="number"
                  dataKey="log2FC"
                  name="log2 Fold Change"
                  label={{ value: "log2 Fold Change", angle: -90, position: "insideLeft" }}
                  domain={[-5, 5]}
                />
                <Tooltip
                  cursor={{ strokeDasharray: "3 3" }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-white dark:bg-gray-900 border rounded-lg p-3 shadow-lg">
                          <p className="font-semibold">{data.gene}</p>
                          <p className="text-sm">Avg Expression: {data.avgExpression}</p>
                          <p className="text-sm">log2FC: {data.log2FC}</p>
                          <p className="text-sm">p-value: {data.pValue.toExponential(2)}</p>
                          <p className="text-sm">adj. p-value: {data.padj.toExponential(2)}</p>
                          <p className="text-sm">
                            Status: <span className={
                              data.significance === "Up" ? "text-red-600 font-semibold" :
                              data.significance === "Down" ? "text-blue-600 font-semibold" :
                              "text-gray-600"
                            }>{data.significance}</span>
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <ReferenceLine y={0} stroke="#666" strokeDasharray="3 3" strokeWidth={2} />
                <ReferenceLine y={1} stroke="#666" strokeDasharray="3 3" />
                <ReferenceLine y={-1} stroke="#666" strokeDasharray="3 3" />
                <Scatter name="Genes" data={processedData}>
                  {processedData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getColor(entry.significance)} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 pt-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-600 rounded-full"></div>
              <span className="text-sm">Upregulated (log2FC &gt; 1, p &lt; 0.05)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
              <span className="text-sm">Downregulated (log2FC &lt; -1, p &lt; 0.05)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
              <span className="text-sm">Not Significant</span>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-4 gap-4 pt-4 border-t">
            <div className="text-center">
              <div className="text-2xl font-bold">{processedData.length}</div>
              <div className="text-sm text-muted-foreground">Total Genes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{upregulated}</div>
              <div className="text-sm text-muted-foreground">Upregulated</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{downregulated}</div>
              <div className="text-sm text-muted-foreground">Downregulated</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{processedData.length - upregulated - downregulated}</div>
              <div className="text-sm text-muted-foreground">Not Significant</div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="pt-4 border-t">
            <h4 className="text-sm font-semibold mb-2">About MA Plot</h4>
            <p className="text-sm text-muted-foreground">
              MA plot displays the relationship between mean expression level (A) and log fold change (M).
              Points are colored based on significance thresholds. This visualization helps identify
              expression-dependent biases in differential expression analysis.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
