import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { Layout } from './components/Layout';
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
            <div className="content content--center">
              <div className="section__container">
                <div className="section__content section__content--notice">
                  <div>
                    <h1>404</h1>
                    <p>You appear to have lost your way.</p>
                    <p><a href="/">Return to the homepage</a></p>
                  </div>
                </div>
              </div>
            </div>
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;
