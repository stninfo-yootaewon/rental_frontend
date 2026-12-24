import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RoleRoute from './components/RoleRoute';
import MainPage from './pages/MainPage';
import LoginPage from './pages/auth/LoginPage';
import SignUpPage from './pages/auth/SignUpPage';
import UserManagePage from './pages/admin/UserManagePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route element={<RoleRoute roles={['ADMIN']} />}>
          <Route path="/user/manage" element={<UserManagePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
