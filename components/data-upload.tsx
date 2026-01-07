"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileText, CheckCircle2 } from "lucide-react";

interface DataUploadProps {
  onDataUploaded: () => void;
}

export default function DataUpload({ onDataUploaded }: DataUploadProps) {
  const [files, setFiles] = useState<{
    counts?: File;
    metadata?: File;
    deg?: File;
  }>({});

  const handleFileChange = (type: keyof typeof files, file: File | null) => {
    if (file) {
      setFiles((prev) => ({ ...prev, [type]: file }));
    }
  };

  const handleUpload = () => {
    // Mock upload - in production, this would parse and process the files
    if (files.counts || files.deg) {
      onDataUploaded();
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
              disabled={!files.counts && !files.deg}
              size="lg"
            >
              Load Data & Start Analysis
            </Button>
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
