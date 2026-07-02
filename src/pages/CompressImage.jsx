import React, { useState } from 'react';
import FileUploader from '../components/FileUploader';
import { compressImage } from '../tools/imageTools';
import { Download, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';
import { saveAs } from 'file-saver';
import { motion } from 'framer-motion';

const CompressImage = () => {
  const [files, setFiles] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState([]);
  const [options, setOptions] = useState({
    maxSizeMB: 1,
    maxWidthOrHeight: 1920,
    quality: 0.8
  });

  const handleFilesAdded = (newFiles) => {
    setFiles([...files, ...newFiles]);
  };

  const handleRemoveFile = (index) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    setFiles(newFiles);
  };

  const processImages = async () => {
    if (files.length === 0) return;
    setIsProcessing(true);
    setResults([]);

    try {
      const processedResults = [];
      for (const file of files) {
        const compressed = await compressImage(file, {
          maxSizeMB: options.maxSizeMB,
          maxWidthOrHeight: options.maxWidthOrHeight,
          initialQuality: options.quality
        });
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
      alert('Gagal mengompres gambar. Pastikan format file benar.');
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
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Compress Image</h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
          Optimalkan gambar Anda (JPG, PNG, WEBP) dengan cepat. Kurangi ukuran file tanpa kehilangan kualitas yang nyata.
        </p>
      </div>

      <div className="card-glass p-8 mb-8">
        <FileUploader 
          files={files} 
          onFilesAdded={handleFilesAdded} 
          onRemoveFile={handleRemoveFile}
          accept={{ 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] }}
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gray-50 dark:bg-slate-800/50 rounded-2xl border border-gray-100 dark:border-slate-800">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Max Size (MB)</label>
            <input 
              type="number" 
              value={options.maxSizeMB}
              onChange={(e) => setOptions({...options, maxSizeMB: parseFloat(e.target.value)})}
              className="w-full px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Quality (0-1)</label>
            <input 
              type="range" 
              min="0.1" 
              max="1" 
              step="0.1"
              value={options.quality}
              onChange={(e) => setOptions({...options, quality: parseFloat(e.target.value)})}
              className="w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary-600 mt-4"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Low</span>
              <span>High ({options.quality})</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <button
            onClick={processImages}
            disabled={files.length === 0 || isProcessing}
            className="btn-primary w-full md:w-auto min-w-[200px] flex items-center justify-center space-x-2"
          >
            {isProcessing ? (
              <>
                <RefreshCw className="h-5 w-5 animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <span>Compress Images</span>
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
                <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-xl shrink-0">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div className="truncate">
                  <p className="font-medium text-gray-900 dark:text-white truncate">{res.original.name}</p>
                  <p className="text-sm text-gray-500">
                    <span className="line-through">{(res.originalSize / 1024 / 1024).toFixed(2)} MB</span>
                    <span className="mx-2">→</span>
                    <span className="text-green-600 font-bold">{(res.compressedSize / 1024 / 1024).toFixed(2)} MB</span>
                    <span className="ml-2 text-xs bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full">-{res.ratio}%</span>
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

export default CompressImage;
