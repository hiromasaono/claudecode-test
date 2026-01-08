# RNA-seq Analysis Viewer

A comprehensive web-based platform for visualizing and analyzing RNA sequencing data, built with Next.js 16 and modern web technologies.

## 🌐 Live Demo

**GitHub Pages**: https://hiromasaono.github.io/claudecode-test/

## 🚀 GitHub Pages Deployment

This project is automatically deployed to GitHub Pages using GitHub Actions.

### Initial Setup (Required Once)

To enable automatic deployment, configure GitHub Pages in your repository:

1. Go to your repository on GitHub
2. Navigate to **Settings** → **Pages** (in the left sidebar)
3. Under "Build and deployment":
   - **Source**: Select **GitHub Actions** (not "Deploy from a branch")
4. Save the changes

Once configured, pushes to the deployment branch will automatically trigger a build and deployment.

### Deployment Workflow

- **Auto-deploy**: Triggered on push to `claude/refactor-complex-mk3qhwkt6muvl5n9-TgnCW` branch
- **Manual deploy**: Available via Actions tab → "Deploy to GitHub Pages" → "Run workflow"
- **Build status**: Check the Actions tab to monitor deployment progress
- **Live in**: ~2-3 minutes after successful deployment

## Features

### Data Management
- **File Upload**: Support for multiple file formats
  - CSV/TSV count matrices
  - DESeq2/edgeR differential expression results
  - Sample metadata
  - Future support for FASTQ files

### Visualizations
- **Heatmap**: Interactive heatmap with hierarchical clustering showing gene expression patterns across samples
- **Volcano Plot**: Differential gene expression visualization with log2 fold change vs statistical significance
- **MA Plot**: Mean expression vs fold change scatter plot for quality assessment

### Analysis Tools
- **DEG Analysis**: Comprehensive differential expression gene table with:
  - Sortable columns (gene name, fold change, p-values)
  - Search and filter functionality
  - Export capabilities

- **GO Analysis**: Gene Ontology enrichment analysis with:
  - Biological Process, Molecular Function, and Cellular Component categories
  - Interactive bar charts showing enrichment significance
  - Gene annotations for each term

- **PCA/Clustering**: Principal Component Analysis for:
  - Sample grouping visualization
  - Variance explained analysis
  - Batch effect detection

### UI/UX Features
- Modern, responsive design using shadcn/ui components
- Dark mode support
- Real-time search and filtering
- Interactive charts with tooltips
- Tab-based navigation

## Tech Stack

- **Framework**: Next.js 16 with Turbopack
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **State Management**: React hooks
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd RNA-seq-DataViewer
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/
│   ├── analysis/          # Analysis components
│   │   ├── deg-analysis-view.tsx
│   │   ├── go-analysis-view.tsx
│   │   └── pca-view.tsx
│   ├── visualizations/    # Visualization components
│   │   ├── heatmap-view.tsx
│   │   ├── volcano-plot-view.tsx
│   │   └── ma-plot-view.tsx
│   ├── ui/                # Reusable UI components
│   ├── data-upload.tsx    # File upload component
│   └── rna-seq-viewer.tsx # Main viewer component
├── lib/
│   └── utils.ts           # Utility functions
└── public/                # Static assets
```

## Usage

1. **Upload Data**: Click "Load Data & Start Analysis" and upload your RNA-seq data files
2. **Navigate Tabs**: Switch between different visualization and analysis views
3. **Search & Filter**: Use the search bar to find specific genes
4. **Export Results**: Download analysis results and visualizations

## Data Format Requirements

### Count Matrix
- Tab or comma-separated values
- Rows: genes, Columns: samples
- First column: gene names

### DEG Results
- Required columns: gene name, log2FC, p-value, adjusted p-value
- Compatible with DESeq2 and edgeR output formats

### Metadata
- Sample information including conditions and replicates
- Used for grouping in PCA and other analyses

## Future Enhancements

- FASTQ file support with quality control metrics
- Real-time processing of uploaded data
- Additional plot types (box plots, violin plots)
- Pathway enrichment analysis (KEGG, Reactome)
- Gene set enrichment analysis (GSEA)
- Data persistence and project management
- Collaborative features and sharing

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## License

This project is open source and available under the MIT License.
