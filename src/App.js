import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RoleRoute from './components/RoleRoute';
import MainPage from './pages/MainPage';
import LoginPage from './pages/auth/LoginPage';
import SignUpPage from './pages/auth/SignUpPage';
import UserManagePage from './pages/admin/UserManagePage';
import ModelManagePage from './pages/admin/ModelManagePage';
import EquipmentListPage from './pages/equipment/EquipmentListPage';
import RentalRequestPage from './pages/rental/RentalRequestPage';
import MyRentalPage from './pages/rental/MyRentalPage';
import RentalManagePage from './pages/admin/RentalManagePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route element={<RoleRoute roles={['USER', 'ADMIN']} />}>
          <Route path="/equipment" element={<EquipmentListPage />} />
          <Route path="/rental/request" element={<RentalRequestPage />} />
          <Route path="/rental/my" element={<MyRentalPage />} />
        </Route>

        <Route element={<RoleRoute roles={['ADMIN']} />}>
          <Route path="/user/manage" element={<UserManagePage />} />
          <Route path="/model/manage" element={<ModelManagePage />} />
          <Route path="/rental/manage" element={<RentalManagePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
