import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { Layout } from './components/Layout';
import { PageSection } from './components/PageSection';
import Home from './pages/Home';
// Import other pages as you create them
// import About from './pages/About';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <Layout pagename="Links">
            <Home />
          </Layout>
        } />

        {/* Add other routes as needed */}

        {/* 404 page */}
        <Route path="*" element={
          <Layout pagename="Page Not Found">
            <div className="content">
              <PageSection>
                <h1>404 - Page Not Found</h1>
                <p>The page you're looking for doesn't exist.</p>
              </PageSection>
            </div>
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;
