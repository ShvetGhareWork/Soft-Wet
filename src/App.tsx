import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { DsaHomePage } from './pages/DsaHomePage';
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
          <Route
            path="/quick-revision"
            element={<QuickRevisionPage track="hld-lld" />}
          />
          <Route
            path="/dsa"
            element={<DsaHomePage onOpenSearch={() => setSearchOpen(true)} />}
          />
          <Route
            path="/dsa/quick-revision"
            element={<QuickRevisionPage track="dsa" />}
          />
          <Route
            path="/dsa/:sectionSlug/:topicSlug"
            element={<TopicPage track="dsa" />}
          />
          <Route
            path="/:sectionSlug/:topicSlug"
            element={<TopicPage track="hld-lld" />}
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
