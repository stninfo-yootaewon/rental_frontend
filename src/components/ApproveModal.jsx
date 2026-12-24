import { useState } from "react";
import api, { getErrorMessage } from "../api";

const backgroundStyle = {
  position: "fixed",
  inset: 0,
  background: "rgba(0, 0, 0, 0.4)",
};

const boxStyle = {
  width: 400,
  margin: "100px auto",
  padding: 20,
  background: "white",
};

function ApproveModal({ user, onClose }) {
  const [roleCd, setRoleCd] = useState("");
  const [error, setError] = useState("");

  async function approve() {
    if (roleCd === "") {
      setError("권한을 선택하세요.");
      return;
    }

    try {
      await api.post("/admin/users/approve", {
        userId: user.userId,
        roleCd,
      });
      onClose();
    } catch (err) {
      setError(getErrorMessage(err, "승인에 실패했습니다."));
    }
  }
  return (
    <div style={backgroundStyle}>
      <div style={boxStyle}>
        <h3>가입 승인</h3>
        <p>
          사번 · 이름: {user.empNo} · {user.userNm}
        </p>
        <p>소속팀: {user.deptNm}</p>
        <p>이메일: {user.email}</p>
        <p>
          역할:
          <select value={roleCd} onChange={(e) => setRoleCd(e.target.value)}>
            <option value="">없음</option>
            <option value="USER">USER</option>
            <option value="ADMIN">ADMIN</option>
          </select>
        </p>
        {error && <p>{error}</p>}
        <button onClick={onClose}>취소</button>{" "}
        <button onClick={approve}>승인</button>
      </div>
    </div>
  );
}

export default ApproveModal;
