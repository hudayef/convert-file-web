import React, { useState } from 'react';
import FileUploader from '../components/FileUploader';
import { compressPDF } from '../tools/pdfTools';
import { Download, RefreshCw, CheckCircle, FileSearch } from 'lucide-react';
import { saveAs } from 'file-saver';
import { motion } from 'framer-motion';

const CompressPDF = () => {
  const [files, setFiles] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState([]);

  const handleFilesAdded = (newFiles) => {
    setFiles([...files, ...newFiles]);
  };

  const handleRemoveFile = (index) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    setFiles(newFiles);
  };

  const processCompress = async () => {
    if (files.length === 0) return;
    setIsProcessing(true);
    setResults([]);

    try {
      const processedResults = [];
      for (const file of files) {
        const compressed = await compressPDF(file);
        processedResults.push({
          original: file,
          compressed: compressed,
          originalSize: file.size,
          compressedSize: compressed.size,
          ratio: (((file.size - compressed.size) / file.size) * 100).toFixed(1)
        });
      }
      setResults(processedResults);
    } catch (error) {
      console.error(error);
      alert('Gagal mengompres PDF.');
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadFile = (file) => {
    saveAs(file.compressed, `compressed-${file.original.name}`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Compress PDF</h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
          Optimalkan file PDF Anda agar lebih ringan tanpa merusak struktur dokumen.
        </p>
      </div>

      <div className="card-glass p-8 mb-8">
        <FileUploader 
          files={files} 
          onFilesAdded={handleFilesAdded} 
          onRemoveFile={handleRemoveFile}
          accept={{ 'application/pdf': ['.pdf'] }}
        />

        <div className="mt-8 flex justify-center">
          <button
            onClick={processCompress}
            disabled={files.length === 0 || isProcessing}
            className="btn-primary w-full md:w-auto min-w-[200px] flex items-center justify-center space-x-2"
          >
            {isProcessing ? (
              <>
                <RefreshCw className="h-5 w-5 animate-spin" />
                <span>Compressing...</span>
              </>
            ) : (
              <span>Compress PDFs</span>
            )}
          </button>
        </div>
      </div>

      {results.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Hasil Kompresi</h2>
          {results.map((res, idx) => (
            <div key={idx} className="card-glass p-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-4 overflow-hidden">
                <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-xl shrink-0">
                  <CheckCircle className="h-6 w-6 text-red-600" />
                </div>
                <div className="truncate">
                  <p className="font-medium text-gray-900 dark:text-white truncate">{res.original.name}</p>
                  <p className="text-sm text-gray-500">
                    Size: <span className="text-red-600 font-bold">{(res.compressedSize / 1024 / 1024).toFixed(2)} MB</span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => downloadFile(res)}
                className="btn-primary py-2 px-4 text-sm flex items-center space-x-2 shrink-0"
              >
                <Download className="h-4 w-4" />
                <span>Download</span>
              </button>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default CompressPDF;
