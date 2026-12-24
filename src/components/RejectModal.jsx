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

function RejectModal({ user, onClose }) {
  const [rejectRsn, setRejectRsn] = useState("");
  const [error, setError] = useState("");

  async function reject() {
    if (rejectRsn.trim() === "") {
      setError("반려 사유를 입력하세요.");
      return;
    }

    try {
      await api.post("/admin/users/reject", {
        userId: user.userId,
        rejectRsn,
      });
      onClose();
    } catch (err) {
      setError(getErrorMessage(err, "반려에 실패했습니다."));
    }
  }

  return (
    <div style={backgroundStyle}>
      <div style={boxStyle}>
        <h3>가입 반려</h3>
        <p>{user.userNm}님의 가입 신청을 반려합니다.</p>
        <textarea
          rows="7"
          cols="55"
          placeholder="반려 사유를 입력하세요."
          value={rejectRsn}
          onChange={(e) => {
            setRejectRsn(e.target.value);
          }}
        ></textarea>
        <br></br>
        {error && <p>{error}</p>}
        <button onClick={onClose}>취소</button>{" "}
        <button onClick={reject}>반려</button>
      </div>
    </div>
  );
}

export default RejectModal;
