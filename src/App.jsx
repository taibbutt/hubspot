import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Mainlayout from './Mainlayout';
import Signup from './Dashboard/Signup';
import Login from './Dashboard/Login';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Mainlayout />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/login' element={<Login />} />
      </Routes>
    </div>
  );
};

export default App;
