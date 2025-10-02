import './App.css'
import { BrowserRouter } from 'react-router-dom'
import RoutesManager from './setup/routes-manager/index'

function App() {
  return (
    <BrowserRouter>
      <RoutesManager />
    </BrowserRouter>
  );
}

export default App
