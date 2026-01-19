import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard';
import CreatingForm from './pages/CreatingForm';
import SubmitForm from './pages/SubmitForm';
import Login from './pages/Login';
import Submission from './pages/Submission';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login/>} />
        <Route path="/dashboard" element={ 
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
         }  />
        <Route path="/create-form" element={ 
          <ProtectedRoute>
            <CreatingForm/>
          </ProtectedRoute>
         } />
         <Route path="/submissions/:id" element={
          <ProtectedRoute>
            <Submission/>
          </ProtectedRoute>
         } />
         <Route path="/submit-form/:id" element={<SubmitForm/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
