import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function MainPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 화면이 처음 열릴 때 로그인한 사용자 정보를 가져온다.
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

  function goToUserManage() {
    navigate("/user/manage");
  }

  function goToModelManage() {
    navigate("/model/manage");
  }

  function goToEquipment() {
    navigate("/equipment");
  }

  async function logout() {
    await api.post("/auth/logout");
    setUser(null);
  }

  if (loading) {
    return <div>불러오는 중...</div>;
  }

  if (user === null) {
    return (
      <div>
        <h2>ITAM</h2>
        <p>로그인이 필요합니다.</p>
        <button onClick={() => navigate("/login")}>로그인</button>
        <button onClick={() => navigate("/signup")}>회원가입</button>
      </div>
    );
  }

  return (
    <div>
      {user.roleCd === "ADMIN" ? (
        <button onClick={goToUserManage}>사용자 관리</button>
      ) : (
        ""
      )}
      {user.roleCd === "ADMIN" ? (
        <button onClick={goToModelManage}>모델 관리</button>
      ) : (
        ""
      )}
      {user.roleCd === "ADMIN" ? (
        <button onClick={() => navigate("/rental/manage")}>
          대여 승인 관리
        </button>
      ) : (
        ""
      )}
      <button onClick={goToEquipment}>장비 목록</button>
      <button onClick={() => navigate("/rental/request")}>대여 신청</button>
      <button onClick={() => navigate("/rental/my")}>내 대여 이력</button>
      <h2>ITAM</h2>
      <p>
        <b>{user.userNm}</b>({user.deptNm})님, 환영합니다.
      </p>
      <p>
        이메일: {user.email} / 권한: {user.roleCd}
      </p>
      <button onClick={logout}>로그아웃</button>
    </div>
  );
}

export default MainPage;
