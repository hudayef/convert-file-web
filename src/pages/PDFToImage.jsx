import React from 'react';
import { motion } from 'framer-motion';
import { ImageIcon, AlertCircle } from 'lucide-react';

const PDFToImage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card-glass p-12 text-center"
      >
        <div className="inline-flex p-4 bg-amber-50 dark:bg-amber-900/20 rounded-full mb-6">
          <AlertCircle className="h-10 w-10 text-amber-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">PDF to Image</h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-8">
          Fitur konversi PDF ke Gambar sedang dalam tahap integrasi. Kami sedang mengoptimalkan performa rendering di browser.
        </p>
        <div className="flex justify-center space-x-4">
          <a href="/" className="btn-primary">Kembali ke Home</a>
          <a href="/pdf-tools" className="px-6 py-3 border border-gray-200 dark:border-slate-800 rounded-xl font-medium text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-slate-900">PDF Tools</a>
        </div>
      </motion.div>
    </div>
  );
};

export default PDFToImage;
