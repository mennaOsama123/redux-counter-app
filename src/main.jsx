import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { Provider } from 'react-redux';         // ✅ استيراد Provider
import store from './redux/store';              // ✅ استيراد الـ store

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>                    {/* ✅ ربط الـ store بالتطبيق */}
      <App />
    </Provider>
  </StrictMode>
);

