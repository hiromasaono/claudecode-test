"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileText, CheckCircle2, Download } from "lucide-react";
import Papa from "papaparse";
import { useData } from "@/contexts/data-context";
import { DEGData, CountData, MetadataRow } from "@/lib/types/data";

interface DataUploadProps {
  onDataUploaded: () => void;
}

export default function DataUpload({ onDataUploaded }: DataUploadProps) {
  const [files, setFiles] = useState<{
    counts?: File;
    metadata?: File;
    deg?: File;
  }>({});
  const [loading, setLoading] = useState(false);
  const { setDEGData, setCountData, setMetadata } = useData();

  const handleFileChange = (type: keyof typeof files, file: File | null) => {
    if (file) {
      setFiles((prev) => ({ ...prev, [type]: file }));
    }
  };

  const parseDEGFile = (file: File): Promise<DEGData[]> => {
    return new Promise((resolve, reject) => {
      Papa.parse(file, {
        header: true,
        dynamicTyping: true,
        complete: (results) => {
          const data = results.data as any[];
          const degData: DEGData[] = data
            .filter((row) => row.gene)
            .map((row) => ({
              gene: row.gene,
              baseMean: parseFloat(row.baseMean) || 0,
              log2FoldChange: parseFloat(row.log2FoldChange) || 0,
              lfcSE: parseFloat(row.lfcSE) || 0,
              pvalue: parseFloat(row.pvalue) || 0,
              padj: parseFloat(row.padj) || 0,
            }));
          resolve(degData);
        },
        error: (error) => reject(error),
      });
    });
  };

  const parseCountFile = (file: File): Promise<CountData[]> => {
    return new Promise((resolve, reject) => {
      Papa.parse(file, {
        header: true,
        dynamicTyping: true,
        complete: (results) => {
          const data = results.data as any[];
          const countData: CountData[] = data
            .filter((row) => row.gene)
            .map((row) => {
              const { gene, ...samples } = row;
              return { gene, samples };
            });
          resolve(countData);
        },
        error: (error) => reject(error),
      });
    });
  };

  const parseMetadataFile = (file: File): Promise<MetadataRow[]> => {
    return new Promise((resolve, reject) => {
      Papa.parse(file, {
        header: true,
        complete: (results) => {
          const data = results.data as any[];
          const metadata: MetadataRow[] = data
            .filter((row) => row.sample)
            .map((row) => ({
              sample: row.sample,
              condition: row.condition || "",
              replicate: row.replicate || "",
              batch: row.batch || "",
            }));
          resolve(metadata);
        },
        error: (error) => reject(error),
      });
    });
  };

  const handleUpload = async () => {
    if (!files.counts && !files.deg) return;

    setLoading(true);
    try {
      if (files.deg) {
        const degData = await parseDEGFile(files.deg);
        setDEGData(degData);
      }

      if (files.counts) {
        const countData = await parseCountFile(files.counts);
        setCountData(countData);
      }

      if (files.metadata) {
        const metadata = await parseMetadataFile(files.metadata);
        setMetadata(metadata);
      }

      onDataUploaded();
    } catch (error) {
      console.error("Error parsing files:", error);
      alert("Error parsing files. Please check the file format.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Upload RNA-seq Data</CardTitle>
          <CardDescription>
            Upload your RNA sequencing data files to begin analysis. Supported formats: CSV, TSV, DESeq2/edgeR output.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Count Matrix Upload */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Count Matrix (Optional)</label>
            <div className="border-2 border-dashed rounded-lg p-6 hover:border-primary/50 transition-colors">
              <div className="flex flex-col items-center justify-center gap-2">
                {files.counts ? (
                  <>
                    <CheckCircle2 className="h-8 w-8 text-green-500" />
                    <p className="text-sm font-medium">{files.counts.name}</p>
                  </>
                ) : (
                  <>
                    <Upload className="h-8 w-8 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Upload count matrix (CSV/TSV)
                    </p>
                  </>
                )}
                <input
                  type="file"
                  accept=".csv,.tsv,.txt"
                  onChange={(e) => handleFileChange("counts", e.target.files?.[0] || null)}
                  className="hidden"
                  id="counts-upload"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => document.getElementById("counts-upload")?.click()}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Select File
                </Button>
              </div>
            </div>
          </div>

          {/* Metadata Upload */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Sample Metadata (Optional)</label>
            <div className="border-2 border-dashed rounded-lg p-6 hover:border-primary/50 transition-colors">
              <div className="flex flex-col items-center justify-center gap-2">
                {files.metadata ? (
                  <>
                    <CheckCircle2 className="h-8 w-8 text-green-500" />
                    <p className="text-sm font-medium">{files.metadata.name}</p>
                  </>
                ) : (
                  <>
                    <Upload className="h-8 w-8 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Upload sample metadata (CSV/TSV)
                    </p>
                  </>
                )}
                <input
                  type="file"
                  accept=".csv,.tsv,.txt"
                  onChange={(e) => handleFileChange("metadata", e.target.files?.[0] || null)}
                  className="hidden"
                  id="metadata-upload"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => document.getElementById("metadata-upload")?.click()}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Select File
                </Button>
              </div>
            </div>
          </div>

          {/* DEG Results Upload */}
          <div className="space-y-2">
            <label className="text-sm font-medium">DEG Analysis Results (DESeq2/edgeR)</label>
            <div className="border-2 border-dashed rounded-lg p-6 hover:border-primary/50 transition-colors">
              <div className="flex flex-col items-center justify-center gap-2">
                {files.deg ? (
                  <>
                    <CheckCircle2 className="h-8 w-8 text-green-500" />
                    <p className="text-sm font-medium">{files.deg.name}</p>
                  </>
                ) : (
                  <>
                    <Upload className="h-8 w-8 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Upload DEG analysis results (CSV/TSV)
                    </p>
                  </>
                )}
                <input
                  type="file"
                  accept=".csv,.tsv,.txt"
                  onChange={(e) => handleFileChange("deg", e.target.files?.[0] || null)}
                  className="hidden"
                  id="deg-upload"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => document.getElementById("deg-upload")?.click()}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Select File
                </Button>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <Button
              onClick={handleUpload}
              disabled={(!files.counts && !files.deg) || loading}
              size="lg"
            >
              {loading ? "Processing..." : "Load Data & Start Analysis"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Sample Data Card */}
      <Card>
        <CardHeader>
          <CardTitle>Try with Sample Data</CardTitle>
          <CardDescription>
            Download sample files to test the viewer
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href="/sample-data/deg_results.csv"
              download
              className="flex items-center justify-center gap-2 p-4 border rounded-lg hover:bg-muted transition-colors"
            >
              <Download className="h-4 w-4" />
              <span className="text-sm font-medium">DEG Results</span>
            </a>
            <a
              href="/sample-data/count_matrix.csv"
              download
              className="flex items-center justify-center gap-2 p-4 border rounded-lg hover:bg-muted transition-colors"
            >
              <Download className="h-4 w-4" />
              <span className="text-sm font-medium">Count Matrix</span>
            </a>
            <a
              href="/sample-data/metadata.csv"
              download
              className="flex items-center justify-center gap-2 p-4 border rounded-lg hover:bg-muted transition-colors"
            >
              <Download className="h-4 w-4" />
              <span className="text-sm font-medium">Metadata</span>
            </a>
          </div>
        </CardContent>
      </Card>

      {/* Information Card */}
      <Card>
        <CardHeader>
          <CardTitle>Supported File Formats</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div>
            <strong>Count Matrix:</strong> Tab-separated or comma-separated values with genes as rows and samples as columns
          </div>
          <div>
            <strong>Metadata:</strong> Sample information including conditions, replicates, and batch information
          </div>
          <div>
            <strong>DEG Results:</strong> Output from DESeq2 or edgeR including log2 fold changes, p-values, and adjusted p-values
          </div>
          <div>
            <strong>FASTQ:</strong> Raw sequencing reads (future support)
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
