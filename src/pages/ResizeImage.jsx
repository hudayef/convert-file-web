import React, { useState } from 'react';
import FileUploader from '../components/FileUploader';
import { resizeImage } from '../tools/imageTools';
import { Download, RefreshCw, CheckCircle, Scaling } from 'lucide-react';
import { saveAs } from 'file-saver';
import { motion } from 'framer-motion';

const ResizeImage = () => {
  const [files, setFiles] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState([]);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  const handleFilesAdded = (newFiles) => {
    setFiles([...files, ...newFiles]);
  };

  const handleRemoveFile = (index) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    setFiles(newFiles);
  };

  const processResize = async () => {
    if (files.length === 0) return;
    setIsProcessing(true);
    setResults([]);

    try {
      const processedResults = [];
      for (const file of files) {
        const resized = await resizeImage(file, dimensions.width, dimensions.height);
        processedResults.push({
          original: file,
          resized: resized,
          dimensions: `${dimensions.width}x${dimensions.height}`
        });
      }
      setResults(processedResults);
    } catch (error) {
      console.error(error);
      alert('Gagal meresize gambar.');
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadFile = (file) => {
    saveAs(file.resized, `resized-${file.original.name}`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Resize Image</h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
          Ubah resolusi gambar Anda dengan mudah. Tentukan lebar dan tinggi yang diinginkan.
        </p>
      </div>

      <div className="card-glass p-8 mb-8">
        <FileUploader 
          files={files} 
          onFilesAdded={handleFilesAdded} 
          onRemoveFile={handleRemoveFile}
          accept={{ 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] }}
        />

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gray-50 dark:bg-slate-800/50 rounded-2xl border border-gray-100 dark:border-slate-800">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Width (px)</label>
            <input 
              type="number" 
              value={dimensions.width}
              onChange={(e) => setDimensions({...dimensions, width: parseInt(e.target.value)})}
              className="w-full px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Height (px)</label>
            <input 
              type="number" 
              value={dimensions.height}
              onChange={(e) => setDimensions({...dimensions, height: parseInt(e.target.value)})}
              className="w-full px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white"
            />
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <button
            onClick={processResize}
            disabled={files.length === 0 || isProcessing}
            className="btn-primary w-full md:w-auto min-w-[200px] flex items-center justify-center space-x-2"
          >
            {isProcessing ? (
              <>
                <RefreshCw className="h-5 w-5 animate-spin" />
                <span>Resizing...</span>
              </>
            ) : (
              <span>Resize Images</span>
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
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Hasil Resize</h2>
          {results.map((res, idx) => (
            <div key={idx} className="card-glass p-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-4 overflow-hidden">
                <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl shrink-0">
                  <CheckCircle className="h-6 w-6 text-indigo-600" />
                </div>
                <div className="truncate">
                  <p className="font-medium text-gray-900 dark:text-white truncate">{res.original.name}</p>
                  <p className="text-sm text-gray-500">
                    New Dimensions: <span className="text-indigo-600 font-bold">{res.dimensions}</span>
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

export default ResizeImage;
