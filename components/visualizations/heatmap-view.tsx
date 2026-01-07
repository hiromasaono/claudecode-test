"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Settings2 } from "lucide-react";

export default function HeatmapView() {
  // Mock data for heatmap visualization
  const genes = ["GAPDH", "ACTB", "TP53", "BRCA1", "MYC", "EGFR", "KRAS", "PTEN"];
  const samples = ["Control_1", "Control_2", "Control_3", "Treatment_1", "Treatment_2", "Treatment_3"];

  // Generate mock expression values
  const getColor = (value: number) => {
    const intensity = Math.abs(value);
    if (value > 0) {
      return `rgba(220, 38, 38, ${intensity})`; // Red for upregulation
    } else {
      return `rgba(37, 99, 235, ${Math.abs(value)})`; // Blue for downregulation
    }
  };

  const generateMockValue = () => (Math.random() * 2 - 1).toFixed(2);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Expression Heatmap</CardTitle>
            <CardDescription>
              Hierarchical clustering of gene expression patterns across samples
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
          {/* Controls */}
          <div className="flex gap-2 flex-wrap">
            <Badge variant="outline">Clustering: Hierarchical</Badge>
            <Badge variant="outline">Distance: Euclidean</Badge>
            <Badge variant="outline">Normalization: Z-score</Badge>
            <Badge variant="outline">Top {genes.length} genes</Badge>
          </div>

          {/* Heatmap */}
          <div className="border rounded-lg p-4 bg-white dark:bg-gray-950 overflow-x-auto">
            <div className="min-w-max">
              {/* Header with sample names */}
              <div className="flex mb-2">
                <div className="w-24"></div>
                {samples.map((sample, idx) => (
                  <div
                    key={idx}
                    className="w-20 text-xs text-center font-medium transform -rotate-45 origin-left ml-2"
                    style={{ height: "80px" }}
                  >
                    {sample}
                  </div>
                ))}
              </div>

              {/* Heatmap rows */}
              {genes.map((gene, geneIdx) => (
                <div key={geneIdx} className="flex items-center mb-1">
                  <div className="w-24 text-sm font-medium pr-2 text-right">
                    {gene}
                  </div>
                  {samples.map((_, sampleIdx) => {
                    const value = parseFloat(generateMockValue());
                    return (
                      <div
                        key={sampleIdx}
                        className="w-20 h-8 mx-0.5 flex items-center justify-center text-xs font-semibold border border-gray-200 dark:border-gray-700 rounded"
                        style={{ backgroundColor: getColor(value) }}
                        title={`${gene} - ${samples[sampleIdx]}: ${value}`}
                      >
                        <span className="text-white drop-shadow-lg">
                          {value}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-4 pt-4">
            <span className="text-sm text-muted-foreground">Expression Level:</span>
            <div className="flex items-center gap-2">
              <div className="w-20 h-4 bg-gradient-to-r from-blue-600 to-gray-200 rounded"></div>
              <span className="text-xs">Down</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-20 h-4 bg-gradient-to-r from-gray-200 to-red-600 rounded"></div>
              <span className="text-xs">Up</span>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t">
            <div className="text-center">
              <div className="text-2xl font-bold">{genes.length}</div>
              <div className="text-sm text-muted-foreground">Genes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{samples.length}</div>
              <div className="text-sm text-muted-foreground">Samples</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">2</div>
              <div className="text-sm text-muted-foreground">Conditions</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
