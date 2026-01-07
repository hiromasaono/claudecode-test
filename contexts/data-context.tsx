"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { RNASeqData, DEGData, CountData, MetadataRow } from "@/lib/types/data";

interface DataContextType {
  data: RNASeqData;
  setDEGData: (data: DEGData[]) => void;
  setCountData: (data: CountData[]) => void;
  setMetadata: (data: MetadataRow[]) => void;
  hasData: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<RNASeqData>({
    degData: [],
    countData: [],
    metadata: [],
  });

  const setDEGData = (degData: DEGData[]) => {
    setData((prev) => ({ ...prev, degData }));
  };

  const setCountData = (countData: CountData[]) => {
    setData((prev) => ({ ...prev, countData }));
  };

  const setMetadata = (metadata: MetadataRow[]) => {
    setData((prev) => ({ ...prev, metadata }));
  };

  const hasData = data.degData.length > 0 || data.countData.length > 0;

  return (
    <DataContext.Provider
      value={{
        data,
        setDEGData,
        setCountData,
        setMetadata,
        hasData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
}
