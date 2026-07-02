import React from 'react';
import { motion } from 'framer-motion';
import ToolCard from '../components/ToolCard';
import { 
  Image as ImageIcon, 
  FileText, 
  Files, 
  Scissors, 
  ArrowRightLeft, 
  Minimize2, 
  FileSearch,
  Layout as LayoutIcon,
  Scaling
} from 'lucide-react';

const Home = () => {
  const tools = [
    {
      title: 'Compress Image',
      description: 'Kurangi ukuran file gambar tanpa mengurangi kualitas secara signifikan.',
      icon: Minimize2,
      href: '/compress-image',
      color: 'bg-blue-500',
    },
    {
      title: 'Compress PDF',
      description: 'Optimalkan ukuran file PDF agar lebih mudah dibagikan.',
      icon: FileSearch,
      href: '/compress-pdf',
      color: 'bg-red-500',
    },
    {
      title: 'Merge PDF',
      description: 'Gabungkan beberapa file PDF menjadi satu dokumen tunggal.',
      icon: Files,
      href: '/merge-pdf',
      color: 'bg-orange-500',
    },
    {
      title: 'Split PDF',
      description: 'Pisahkan halaman PDF menjadi dokumen-dokumen terpisah.',
      icon: Scissors,
      href: '/split-pdf',
      color: 'bg-purple-500',
    },
    {
      title: 'Image Converter',
      description: 'Ubah format gambar antar JPG, PNG, dan WEBP dengan mudah.',
      icon: ArrowRightLeft,
      href: '/convert-image',
      color: 'bg-emerald-500',
    },
    {
      title: 'Resize Image',
      description: 'Ubah dimensi gambar sesuai kebutuhan Anda.',
      icon: Scaling,
      href: '/resize-image',
      color: 'bg-indigo-500',
    },
    {
      title: 'PDF to Image',
      description: 'Konversi setiap halaman PDF menjadi file gambar berkualitas tinggi.',
      icon: ImageIcon,
      href: '/pdf-to-image',
      color: 'bg-amber-500',
    },
    {
      title: 'Word to PDF',
      description: 'Konversi dokumen Word (.docx) menjadi file PDF yang rapi.',
      icon: FileText,
      href: '/word-to-pdf',
      color: 'bg-blue-600',
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-primary-500/10 blur-[120px] rounded-full"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 mb-6">
              ✨ Simple & Modern File Solutions
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-8">
              Simple Online <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-400">
                File Tools
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400 mb-10 leading-relaxed">
              Platform serba guna untuk kompresi, konversi, dan manipulasi file secara instan. 
              Ringan, aman, dan tanpa biaya tersembunyi.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button 
                onClick={() => document.getElementById('tools-grid').scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                Start Now
              </button>
              <button className="px-6 py-3 border border-gray-200 dark:border-slate-800 rounded-xl font-medium text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-slate-900 transition-all active:scale-95">
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tools Grid */}
      <section id="tools-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Pilih Tool Anda</h2>
          <p className="text-gray-500 dark:text-gray-400">Semua yang Anda butuhkan untuk mengelola file dalam satu tempat.</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {tools.map((tool, index) => (
            <motion.div key={tool.title} variants={itemVariants}>
              <ToolCard {...tool} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Feature Section */}
      <section className="mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card-glass p-8 md:p-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="inline-flex p-3 rounded-2xl bg-green-500/10 text-green-600 mb-4">
                <LayoutIcon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-2 dark:text-white">Aman & Privat</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">File diproses di browser Anda. Kami tidak menyimpan data Anda di server kami.</p>
            </div>
            <div className="text-center">
              <div className="inline-flex p-3 rounded-2xl bg-blue-500/10 text-blue-600 mb-4">
                <Scaling className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-2 dark:text-white">Sangat Cepat</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Optimasi performa tinggi memastikan konversi dan kompresi selesai dalam hitungan detik.</p>
            </div>
            <div className="text-center">
              <div className="inline-flex p-3 rounded-2xl bg-purple-500/10 text-purple-600 mb-4">
                <Minimize2 className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-2 dark:text-white">Tanpa Instalasi</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Gunakan langsung dari browser tanpa perlu mengunduh perangkat lunak tambahan.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
