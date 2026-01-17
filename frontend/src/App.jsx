import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './layout/Layout';
import Home from './pages/Home';
import URLScanner from './pages/URLScanner';
import FileScanner from './pages/FileScanner';
import Documentation from './pages/Documentation';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/url-scan" element={<URLScanner />} />
          <Route path="/file-scan" element={<FileScanner />} />
          <Route path="/docs" element={<Documentation />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
