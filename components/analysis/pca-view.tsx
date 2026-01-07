"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Settings2 } from "lucide-react";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend } from "recharts";

interface PCAData {
  sample: string;
  pc1: number;
  pc2: number;
  group: string;
}

export default function PCAView() {
  // Generate mock PCA data
  const generateMockPCAData = (): PCAData[] => {
    const controlSamples = ["Control_1", "Control_2", "Control_3", "Control_4"];
    const treatmentSamples = ["Treatment_1", "Treatment_2", "Treatment_3", "Treatment_4"];

    const controlData = controlSamples.map((sample) => ({
      sample,
      pc1: -10 + Math.random() * 15,
      pc2: -5 + Math.random() * 10,
      group: "Control",
    }));

    const treatmentData = treatmentSamples.map((sample) => ({
      sample,
      pc1: 5 + Math.random() * 15,
      pc2: -5 + Math.random() * 10,
      group: "Treatment",
    }));

    return [...controlData, ...treatmentData];
  };

  const data = generateMockPCAData();

  const getColor = (group: string) => {
    return group === "Control" ? "#3b82f6" : "#ef4444";
  };

  const pc1Variance = 45.2;
  const pc2Variance = 23.8;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Principal Component Analysis & Clustering</CardTitle>
            <CardDescription>
              Sample clustering and dimensionality reduction visualization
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
          {/* PCA Parameters */}
          <div className="flex gap-2 flex-wrap">
            <Badge variant="outline">Normalized: DESeq2 rlog</Badge>
            <Badge variant="outline">Top 500 Variable Genes</Badge>
            <Badge variant="outline">PC1: {pc1Variance}% variance</Badge>
            <Badge variant="outline">PC2: {pc2Variance}% variance</Badge>
          </div>

          {/* PCA Plot */}
          <div className="border rounded-lg p-4 bg-white dark:bg-gray-950">
            <ResponsiveContainer width="100%" height={500}>
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  type="number"
                  dataKey="pc1"
                  name="PC1"
                  label={{ value: `PC1 (${pc1Variance}% variance)`, position: "insideBottom", offset: -10 }}
                  domain={[-15, 25]}
                />
                <YAxis
                  type="number"
                  dataKey="pc2"
                  name="PC2"
                  label={{ value: `PC2 (${pc2Variance}% variance)`, angle: -90, position: "insideLeft" }}
                  domain={[-10, 10]}
                />
                <Tooltip
                  cursor={{ strokeDasharray: "3 3" }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload as PCAData;
                      return (
                        <div className="bg-white dark:bg-gray-900 border rounded-lg p-3 shadow-lg">
                          <p className="font-semibold">{data.sample}</p>
                          <p className="text-sm">Group: {data.group}</p>
                          <p className="text-sm">PC1: {data.pc1.toFixed(2)}</p>
                          <p className="text-sm">PC2: {data.pc2.toFixed(2)}</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend />
                <Scatter
                  name="Control"
                  data={data.filter(d => d.group === "Control")}
                  fill="#3b82f6"
                  shape="circle"
                  r={8}
                />
                <Scatter
                  name="Treatment"
                  data={data.filter(d => d.group === "Treatment")}
                  fill="#ef4444"
                  shape="circle"
                  r={8}
                />
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          {/* Variance Explained */}
          <div className="border rounded-lg p-4">
            <h4 className="text-sm font-semibold mb-3">Variance Explained by Principal Components</h4>
            <div className="space-y-2">
              {[
                { pc: "PC1", variance: 45.2 },
                { pc: "PC2", variance: 23.8 },
                { pc: "PC3", variance: 12.5 },
                { pc: "PC4", variance: 8.3 },
                { pc: "PC5", variance: 5.2 },
                { pc: "Others", variance: 5.0 }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span className="text-sm font-medium w-16">{item.pc}</span>
                  <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-6 overflow-hidden">
                    <div
                      className="bg-blue-600 h-full flex items-center justify-end pr-2"
                      style={{ width: `${item.variance}%` }}
                    >
                      <span className="text-xs text-white font-semibold">{item.variance}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-3">
              Cumulative variance explained by PC1-PC2: {(pc1Variance + pc2Variance).toFixed(1)}%
            </p>
          </div>

          {/* Sample Groups */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t">
            <div className="border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
                <h4 className="font-semibold">Control Group</h4>
              </div>
              <div className="space-y-1">
                {data.filter(d => d.group === "Control").map((sample, idx) => (
                  <div key={idx} className="text-sm text-muted-foreground">
                    {sample.sample}
                  </div>
                ))}
              </div>
            </div>

            <div className="border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-4 h-4 bg-red-600 rounded-full"></div>
                <h4 className="font-semibold">Treatment Group</h4>
              </div>
              <div className="space-y-1">
                {data.filter(d => d.group === "Treatment").map((sample, idx) => (
                  <div key={idx} className="text-sm text-muted-foreground">
                    {sample.sample}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t">
            <div className="text-center">
              <div className="text-2xl font-bold">{data.length}</div>
              <div className="text-sm text-muted-foreground">Total Samples</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">2</div>
              <div className="text-sm text-muted-foreground">Groups</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{(pc1Variance + pc2Variance).toFixed(1)}%</div>
              <div className="text-sm text-muted-foreground">Variance (PC1-2)</div>
            </div>
          </div>

          {/* Info */}
          <div className="pt-4 border-t">
            <h4 className="text-sm font-semibold mb-2">About PCA</h4>
            <p className="text-sm text-muted-foreground">
              Principal Component Analysis (PCA) reduces high-dimensional gene expression data into
              principal components that capture the most variance. This visualization shows sample
              relationships and helps identify batch effects or outliers. Samples that cluster together
              have similar expression profiles.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
