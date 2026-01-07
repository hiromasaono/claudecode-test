"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Settings2 } from "lucide-react";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from "recharts";

export default function MAPlotView() {
  // Generate mock data for MA plot
  const generateMockData = () => {
    const genes = ["TP53", "BRCA1", "MYC", "EGFR", "KRAS", "PTEN", "AKT1", "PIK3CA", "NRAS", "BRAF",
                   "CDK4", "CCND1", "RB1", "CDKN2A", "MDM2", "ATM", "CHEK2", "NBN", "RAD51", "BRCA2"];

    return genes.map((gene) => {
      const avgExpression = Math.random() * 15; // 0 to 15 (log2 scale)
      const log2FC = (Math.random() * 8 - 4); // -4 to 4
      const pValue = Math.random();

      let significance = "NS"; // Not Significant
      if (Math.abs(log2FC) > 1 && pValue < 0.05) {
        significance = log2FC > 0 ? "Up" : "Down";
      }

      return {
        gene,
        avgExpression: parseFloat(avgExpression.toFixed(2)),
        log2FC: parseFloat(log2FC.toFixed(2)),
        pValue: parseFloat(pValue.toFixed(4)),
        significance,
      };
    });
  };

  const data = generateMockData();
  const upregulated = data.filter(d => d.significance === "Up").length;
  const downregulated = data.filter(d => d.significance === "Down").length;

  const getColor = (significance: string) => {
    switch (significance) {
      case "Up":
        return "#dc2626"; // red
      case "Down":
        return "#2563eb"; // blue
      default:
        return "#9ca3af"; // gray
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>MA Plot</CardTitle>
            <CardDescription>
              Mean expression vs log2 fold change across all genes
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Settings2 className="h-4 w-4 mr-2" />
              Configure
            </Button>
            <Button variant="outline" size="sm">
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
                  domain={[0, 16]}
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
                          <p className="text-sm">p-value: {data.pValue}</p>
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
                <Scatter name="Genes" data={data}>
                  {data.map((entry, index) => (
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
              <div className="text-2xl font-bold">{data.length}</div>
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
              <div className="text-2xl font-bold">{data.length - upregulated - downregulated}</div>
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
