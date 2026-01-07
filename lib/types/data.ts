export interface DEGData {
  gene: string;
  baseMean: number;
  log2FoldChange: number;
  lfcSE: number;
  pvalue: number;
  padj: number;
}

export interface CountData {
  gene: string;
  samples: { [sampleName: string]: number };
}

export interface MetadataRow {
  sample: string;
  condition: string;
  replicate: string;
  batch: string;
}

export interface RNASeqData {
  degData: DEGData[];
  countData: CountData[];
  metadata: MetadataRow[];
}
