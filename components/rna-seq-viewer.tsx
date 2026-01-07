"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import DataUpload from "@/components/data-upload";
import HeatmapView from "@/components/visualizations/heatmap-view";
import VolcanoPlotView from "@/components/visualizations/volcano-plot-view";
import MAPlotView from "@/components/visualizations/ma-plot-view";
import DEGAnalysisView from "@/components/analysis/deg-analysis-view";
import GOAnalysisView from "@/components/analysis/go-analysis-view";
import PCAView from "@/components/analysis/pca-view";
import { useData } from "@/contexts/data-context";

export default function RNASeqViewer() {
  const { hasData } = useData();
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">RNA-seq Analysis Viewer</h1>
              <p className="text-muted-foreground mt-1">
                Visualize and analyze RNA sequencing data
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant={hasData ? "default" : "secondary"}>
                {hasData ? "Data Loaded" : "No Data"}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {!hasData ? (
          <DataUpload onDataUploaded={() => {}} />
        ) : (
          <div className="space-y-6">
            {/* Search and Filter Bar */}
            <Card>
              <CardHeader>
                <CardTitle>Search & Filter</CardTitle>
                <CardDescription>
                  Filter genes and samples based on your criteria
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <Input
                    placeholder="Search genes (e.g., TP53, BRCA1)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1"
                  />
                  <Button variant="outline">Advanced Filters</Button>
                  <Button>Apply</Button>
                </div>
              </CardContent>
            </Card>

            {/* Analysis Tabs */}
            <Tabs defaultValue="heatmap" className="w-full">
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="heatmap">Heatmap</TabsTrigger>
                <TabsTrigger value="volcano">Volcano Plot</TabsTrigger>
                <TabsTrigger value="maplot">MA Plot</TabsTrigger>
                <TabsTrigger value="deg">DEG Analysis</TabsTrigger>
                <TabsTrigger value="go">GO Analysis</TabsTrigger>
                <TabsTrigger value="pca">PCA/Clustering</TabsTrigger>
              </TabsList>

              <TabsContent value="heatmap" className="mt-6">
                <HeatmapView />
              </TabsContent>

              <TabsContent value="volcano" className="mt-6">
                <VolcanoPlotView />
              </TabsContent>

              <TabsContent value="maplot" className="mt-6">
                <MAPlotView />
              </TabsContent>

              <TabsContent value="deg" className="mt-6">
                <DEGAnalysisView searchQuery={searchQuery} />
              </TabsContent>

              <TabsContent value="go" className="mt-6">
                <GOAnalysisView />
              </TabsContent>

              <TabsContent value="pca" className="mt-6">
                <PCAView />
              </TabsContent>
            </Tabs>
          </div>
        )}
      </main>
    </div>
  );
}
