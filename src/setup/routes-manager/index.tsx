import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { routes } from './routes'
import Login from '../../pages/login/login';

const RoutesManager: React.FC = () => {
  return (
    <Routes>
            <Route path={routes.login} element={<Login/>}/>
    </Routes>
        
    );
};

export default RoutesManager