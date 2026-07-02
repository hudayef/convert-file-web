import React, { useState } from 'react';
import FileUploader from '../components/FileUploader';
import { convertImage } from '../tools/imageTools';
import { Download, RefreshCw, CheckCircle, ArrowRight } from 'lucide-react';
import { saveAs } from 'file-saver';
import { motion } from 'framer-motion';

const ConvertImage = () => {
  const [files, setFiles] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState([]);
  const [targetFormat, setTargetFormat] = useState('image/png');

  const handleFilesAdded = (newFiles) => {
    setFiles([...files, ...newFiles]);
  };

  const handleRemoveFile = (index) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    setFiles(newFiles);
  };

  const processConversion = async () => {
    if (files.length === 0) return;
    setIsProcessing(true);
    setResults([]);

    try {
      const processedResults = [];
      for (const file of files) {
        const converted = await convertImage(file, targetFormat);
        processedResults.push({
          original: file,
          converted: converted,
          format: targetFormat.split('/')[1].toUpperCase()
        });
      }
      setResults(processedResults);
    } catch (error) {
      console.error(error);
      alert('Gagal mengonversi gambar.');
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadFile = (file) => {
    saveAs(file.converted, file.converted.name);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Image Converter</h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
          Ubah format gambar Anda secara instan. Mendukung JPG, PNG, dan WEBP.
        </p>
      </div>

      <div className="card-glass p-8 mb-8">
        <FileUploader 
          files={files} 
          onFilesAdded={handleFilesAdded} 
          onRemoveFile={handleRemoveFile}
          accept={{ 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] }}
        />

        <div className="mt-8 p-6 bg-gray-50 dark:bg-slate-800/50 rounded-2xl border border-gray-100 dark:border-slate-800">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">Target Format</label>
          <div className="flex flex-wrap gap-4">
            {['image/png', 'image/jpeg', 'image/webp'].map((format) => (
              <button
                key={format}
                onClick={() => setTargetFormat(format)}
                className={`px-6 py-2 rounded-xl text-sm font-medium transition-all ${
                  targetFormat === format 
                    ? 'bg-primary-600 text-white shadow-md shadow-primary-500/20' 
                    : 'bg-white dark:bg-slate-900 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-slate-700 hover:border-primary-400'
                }`}
              >
                {format.split('/')[1].toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <button
            onClick={processConversion}
            disabled={files.length === 0 || isProcessing}
            className="btn-primary w-full md:w-auto min-w-[200px] flex items-center justify-center space-x-2"
          >
            {isProcessing ? (
              <>
                <RefreshCw className="h-5 w-5 animate-spin" />
                <span>Converting...</span>
              </>
            ) : (
              <span>Convert Images</span>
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
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Hasil Konversi</h2>
          {results.map((res, idx) => (
            <div key={idx} className="card-glass p-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-4 overflow-hidden">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl shrink-0">
                  <CheckCircle className="h-6 w-6 text-blue-600" />
                </div>
                <div className="truncate">
                  <p className="font-medium text-gray-900 dark:text-white truncate">{res.original.name}</p>
                  <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                    <span className="bg-gray-100 dark:bg-slate-800 px-2 py-0.5 rounded uppercase">{res.original.type.split('/')[1]}</span>
                    <ArrowRight className="h-3 w-3" />
                    <span className="bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-2 py-0.5 rounded font-bold uppercase">{res.format}</span>
                  </div>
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

export default ConvertImage;
