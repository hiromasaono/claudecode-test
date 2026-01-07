"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Settings2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

interface GOTerm {
  term: string;
  category: string;
  pValue: number;
  negLogP: number;
  geneCount: number;
  genes: string[];
}

export default function GOAnalysisView() {
  // Generate mock GO enrichment data
  const generateMockGOData = (): GOTerm[] => {
    return [
      {
        term: "Cell cycle regulation",
        category: "Biological Process",
        pValue: 0.0001,
        negLogP: 4,
        geneCount: 15,
        genes: ["TP53", "BRCA1", "RB1", "CDK4", "CCND1"]
      },
      {
        term: "DNA repair",
        category: "Biological Process",
        pValue: 0.0005,
        negLogP: 3.3,
        geneCount: 12,
        genes: ["BRCA1", "BRCA2", "ATM", "CHEK2", "RAD51"]
      },
      {
        term: "Apoptotic process",
        category: "Biological Process",
        pValue: 0.001,
        negLogP: 3,
        geneCount: 10,
        genes: ["TP53", "BCL2", "BAX", "CASP3"]
      },
      {
        term: "MAPK signaling pathway",
        category: "Biological Process",
        pValue: 0.002,
        negLogP: 2.7,
        geneCount: 18,
        genes: ["KRAS", "BRAF", "NRAS", "EGFR", "MYC"]
      },
      {
        term: "Protein kinase activity",
        category: "Molecular Function",
        pValue: 0.0003,
        negLogP: 3.5,
        geneCount: 14,
        genes: ["AKT1", "PIK3CA", "CDK4", "EGFR"]
      },
      {
        term: "Transcription factor binding",
        category: "Molecular Function",
        pValue: 0.0008,
        negLogP: 3.1,
        geneCount: 11,
        genes: ["TP53", "MYC", "STAT3", "NFκB"]
      },
      {
        term: "ATP binding",
        category: "Molecular Function",
        pValue: 0.003,
        negLogP: 2.5,
        geneCount: 20,
        genes: ["HSP90", "AKT1", "CDK4"]
      },
      {
        term: "Nucleus",
        category: "Cellular Component",
        pValue: 0.0002,
        negLogP: 3.7,
        geneCount: 25,
        genes: ["TP53", "BRCA1", "MYC", "RB1", "STAT3"]
      },
      {
        term: "Cytoplasm",
        category: "Cellular Component",
        pValue: 0.004,
        negLogP: 2.4,
        geneCount: 22,
        genes: ["AKT1", "KRAS", "EGFR", "GAPDH"]
      },
      {
        term: "Mitochondrion",
        category: "Cellular Component",
        pValue: 0.006,
        negLogP: 2.2,
        geneCount: 8,
        genes: ["BCL2", "BAX", "CYCS"]
      }
    ];
  };

  const allData = generateMockGOData();
  const bpData = allData.filter(d => d.category === "Biological Process").slice(0, 5);
  const mfData = allData.filter(d => d.category === "Molecular Function").slice(0, 5);
  const ccData = allData.filter(d => d.category === "Cellular Component").slice(0, 5);

  const getColor = (value: number) => {
    if (value >= 3.5) return "#dc2626"; // High significance - red
    if (value >= 3) return "#ea580c"; // Medium-high - orange
    if (value >= 2.5) return "#f59e0b"; // Medium - amber
    return "#84cc16"; // Lower - lime
  };

  const renderGOChart = (data: GOTerm[]) => (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 200, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" label={{ value: "-log10(p-value)", position: "insideBottom", offset: -5 }} />
        <YAxis
          type="category"
          dataKey="term"
          width={190}
          tick={{ fontSize: 12 }}
        />
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              const data = payload[0].payload as GOTerm;
              return (
                <div className="bg-white dark:bg-gray-900 border rounded-lg p-3 shadow-lg max-w-sm">
                  <p className="font-semibold mb-1">{data.term}</p>
                  <p className="text-sm">p-value: {data.pValue.toExponential(2)}</p>
                  <p className="text-sm">Gene count: {data.geneCount}</p>
                  <p className="text-sm mt-1">Genes: {data.genes.join(", ")}</p>
                </div>
              );
            }
            return null;
          }}
        />
        <Bar dataKey="negLogP" radius={[0, 4, 4, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={getColor(entry.negLogP)} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Gene Ontology Enrichment Analysis</CardTitle>
            <CardDescription>
              Functional enrichment analysis of differentially expressed genes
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
          {/* Summary */}
          <div className="flex gap-2 flex-wrap">
            <Badge variant="outline">{allData.length} Enriched Terms</Badge>
            <Badge variant="outline">p-value &lt; 0.05</Badge>
            <Badge variant="outline">FDR Corrected</Badge>
          </div>

          {/* GO Categories Tabs */}
          <Tabs defaultValue="bp" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="bp">Biological Process</TabsTrigger>
              <TabsTrigger value="mf">Molecular Function</TabsTrigger>
              <TabsTrigger value="cc">Cellular Component</TabsTrigger>
            </TabsList>

            <TabsContent value="bp" className="mt-4">
              <div className="border rounded-lg p-4 bg-white dark:bg-gray-950">
                {renderGOChart(bpData)}
              </div>
            </TabsContent>

            <TabsContent value="mf" className="mt-4">
              <div className="border rounded-lg p-4 bg-white dark:bg-gray-950">
                {renderGOChart(mfData)}
              </div>
            </TabsContent>

            <TabsContent value="cc" className="mt-4">
              <div className="border rounded-lg p-4 bg-white dark:bg-gray-950">
                {renderGOChart(ccData)}
              </div>
            </TabsContent>
          </Tabs>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 pt-4">
            <span className="text-sm font-medium">Significance:</span>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-600 rounded"></div>
              <span className="text-sm">p &lt; 0.0001</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-orange-600 rounded"></div>
              <span className="text-sm">p &lt; 0.001</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-amber-500 rounded"></div>
              <span className="text-sm">p &lt; 0.01</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-lime-500 rounded"></div>
              <span className="text-sm">p &lt; 0.05</span>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t">
            <div className="text-center">
              <div className="text-2xl font-bold">{bpData.length}</div>
              <div className="text-sm text-muted-foreground">Biological Processes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{mfData.length}</div>
              <div className="text-sm text-muted-foreground">Molecular Functions</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{ccData.length}</div>
              <div className="text-sm text-muted-foreground">Cellular Components</div>
            </div>
          </div>

          {/* Info */}
          <div className="pt-4 border-t">
            <h4 className="text-sm font-semibold mb-2">About GO Analysis</h4>
            <p className="text-sm text-muted-foreground">
              Gene Ontology enrichment analysis identifies biological themes by finding over-represented
              GO terms in a list of differentially expressed genes. Terms are ranked by statistical
              significance (p-value) and corrected for multiple testing.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
