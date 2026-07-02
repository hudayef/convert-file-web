import React from 'react';
import { motion } from 'framer-motion';
import { FileText, AlertCircle } from 'lucide-react';

const WordToPDF = () => {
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
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Word to PDF</h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-8">
          Maaf, fitur konversi Word (.docx) langsung di browser sedang dalam tahap pengembangan. 
          Fitur ini memerlukan pustaka yang cukup berat untuk dijalankan secara efisien di browser.
        </p>
        <div className="flex justify-center space-x-4">
          <a href="/" className="btn-primary">Kembali ke Home</a>
          <a href="/compress-image" className="px-6 py-3 border border-gray-200 dark:border-slate-800 rounded-xl font-medium text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-slate-900">Coba Tools Lain</a>
        </div>
      </motion.div>
    </div>
  );
};

export default WordToPDF;
