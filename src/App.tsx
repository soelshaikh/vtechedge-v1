import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import WhoWeArePage from './pages/WhoWeArePage';
import BusinessSolutionsPage from './pages/BusinessSolutionsPage';
import AiAutomationPage from './pages/AiAutomationPage';
import ProductsPage from './pages/ProductsPage';
import ItDigitalPage from './pages/ItDigitalPage';
import HealthcarePage from './pages/HealthcarePage';
import StartupsEcomPage from './pages/StartupsEcomPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="who-we-are" element={<WhoWeArePage />} />
          <Route path="business-solutions" element={<BusinessSolutionsPage />} />
          <Route path="ai-automation" element={<AiAutomationPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="it-digital" element={<ItDigitalPage />} />
          <Route path="healthcare" element={<HealthcarePage />} />
          <Route path="startups-ecom" element={<StartupsEcomPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
