import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './hooks/useTheme';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import CompressImage from './pages/CompressImage';
import ConvertImage from './pages/ConvertImage';
import PDFTools from './pages/PDFTools';
import ResizeImage from './pages/ResizeImage';
import CompressPDF from './pages/CompressPDF';
import WordToPDF from './pages/WordToPDF';
import PDFToImage from './pages/PDFToImage';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/compress-image" element={<CompressImage />} />
            <Route path="/compress-pdf" element={<CompressPDF />} />
            <Route path="/convert-image" element={<ConvertImage />} />
            <Route path="/pdf-tools" element={<PDFTools />} />
            <Route path="/merge-pdf" element={<PDFTools defaultTab="merge" />} />
            <Route path="/split-pdf" element={<PDFTools defaultTab="split" />} />
            <Route path="/resize-image" element={<ResizeImage />} />
            <Route path="/word-to-pdf" element={<WordToPDF />} />
            <Route path="/pdf-to-image" element={<PDFToImage />} />
            {/* Fallback */}
            <Route path="*" element={<Home />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;
