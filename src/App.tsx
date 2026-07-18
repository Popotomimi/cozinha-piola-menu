import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Cliente from './pages/Cliente';
import Resumo from './pages/Resumo';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/cliente" element={<Cliente />} />
          <Route path="/resumo" element={<Resumo />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
