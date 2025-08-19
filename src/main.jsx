import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "antd/dist/reset.css";
import { ConfigProvider } from 'antd'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1677ff', 
          borderRadius: 8,        
          fontFamily: 'Inter, sans-serif', 
        },
      }}
    >
      <App />
    </ConfigProvider>
  </StrictMode>,
)
