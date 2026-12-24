import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import api from "../api";

// 화면만 막는 용도이고, 실제 데이터 차단은 백엔드 AdminInterceptor 에서 한다.
function RoleRoute({ roles }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getUser() {
      try {
        const res = await api.get("/auth/me");
        setUser(res.data);
      } catch (err) {
        setUser(null);
      }
      setLoading(false);
    }
    getUser();
  }, []);

  if (loading) {
    return <div>불러오는 중...</div>;
  }
  if (user === null) {
    return <Navigate to="/login" replace />;
  }
  if (!roles.includes(user.roleCd)) {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
}

export default RoleRoute;
