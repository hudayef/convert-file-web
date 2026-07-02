import React, { useState } from 'react';
import FileUploader from '../components/FileUploader';
import { mergePDFs, splitPDF } from '../tools/pdfTools';
import { Download, RefreshCw, CheckCircle, Files, Scissors, Layers } from 'lucide-react';
import { saveAs } from 'file-saver';
import { motion } from 'framer-motion';

const PDFTools = ({ defaultTab = 'merge' }) => {
  const [files, setFiles] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [results, setResults] = useState([]);

  React.useEffect(() => {
    setActiveTab(defaultTab);
    setFiles([]);
    setResults([]);
  }, [defaultTab]);

  const handleFilesAdded = (newFiles) => {
    setFiles([...files, ...newFiles]);
  };

  const handleRemoveFile = (index) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    setFiles(newFiles);
  };

  const processPDF = async () => {
    if (files.length === 0) return;
    setIsProcessing(true);
    setResults([]);

    try {
      if (activeTab === 'merge') {
        const mergedBlob = await mergePDFs(files);
        setResults([{ 
          name: 'merged_document.pdf', 
          blob: mergedBlob, 
          type: 'Merged PDF' 
        }]);
      } else if (activeTab === 'split') {
        const splitFiles = await splitPDF(files[0]);
        setResults(splitFiles.map((file, idx) => ({
          name: file.name,
          blob: file,
          type: `Page ${idx + 1}`
        })));
      }
    } catch (error) {
      console.error(error);
      alert('Gagal memproses PDF. Pastikan file tidak terkunci (password protected).');
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadFile = (res) => {
    saveAs(res.blob, res.name);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">PDF Tools</h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
          Gabungkan atau pisahkan file PDF Anda dengan mudah langsung di browser.
        </p>
      </div>

      <div className="flex justify-center mb-8">
        <div className="inline-flex p-1 bg-gray-100 dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800">
          <button
            onClick={() => { setActiveTab('merge'); setResults([]); setFiles([]); }}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'merge' 
                ? 'bg-white dark:bg-slate-800 text-primary-600 dark:text-primary-400 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>Merge PDF</span>
          </button>
          <button
            onClick={() => { setActiveTab('split'); setResults([]); setFiles([]); }}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'split' 
                ? 'bg-white dark:bg-slate-800 text-primary-600 dark:text-primary-400 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <Scissors className="h-4 w-4" />
            <span>Split PDF</span>
          </button>
        </div>
      </div>

      <div className="card-glass p-8 mb-8">
        <FileUploader 
          files={files} 
          onFilesAdded={handleFilesAdded} 
          onRemoveFile={handleRemoveFile}
          multiple={activeTab === 'merge'}
          maxFiles={activeTab === 'split' ? 1 : 20}
          accept={{ 'application/pdf': ['.pdf'] }}
        />

        <div className="mt-8 flex justify-center">
          <button
            onClick={processPDF}
            disabled={files.length === 0 || isProcessing}
            className="btn-primary w-full md:w-auto min-w-[200px] flex items-center justify-center space-x-2"
          >
            {isProcessing ? (
              <>
                <RefreshCw className="h-5 w-5 animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <span>{activeTab === 'merge' ? 'Merge PDFs' : 'Split PDF'}</span>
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
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Hasil Proses</h2>
          {results.map((res, idx) => (
            <div key={idx} className="card-glass p-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-4 overflow-hidden">
                <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl shrink-0">
                  <CheckCircle className="h-6 w-6 text-primary-600" />
                </div>
                <div className="truncate">
                  <p className="font-medium text-gray-900 dark:text-white truncate">{res.name}</p>
                  <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider font-semibold">{res.type}</p>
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

export default PDFTools;
