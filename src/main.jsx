
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter } from 'react-router';

import curdStore from './Redux/Store.jsx';
import { Provider } from 'react-redux';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Provider store={curdStore}>
      <App />
    </Provider>
  </BrowserRouter>)
