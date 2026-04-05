import { Link, Route, Routes } from 'react-router-dom';
import './App.css';
import { Home } from './pages/home';
import Register from './components/Register';

function App() {
  return (
    <div>
      <Link to={"/"}>Home</Link>
      <Link to={"/register"}>Register</Link>
      <Routes>
        <Route path='/' element={<Home />}>Home</Route>
        <Route path='/register' element={<Register />}>Register</Route>
      </Routes>
    </div>
  );
}

export default App;
