import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { QuickRevisionPage } from './pages/QuickRevisionPage';
import { TopicPage } from './pages/TopicPage';

export function App() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <BrowserRouter>
      <Layout searchOpen={searchOpen} setSearchOpen={setSearchOpen}>
        <Routes>
          <Route
            path="/"
            element={<HomePage onOpenSearch={() => setSearchOpen(true)} />}
          />
          <Route path="/quick-revision" element={<QuickRevisionPage />} />
          <Route path="/:sectionSlug/:topicSlug" element={<TopicPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
