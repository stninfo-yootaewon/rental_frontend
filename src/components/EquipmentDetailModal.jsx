import { useEffect, useState } from "react";
import api, { getErrorMessage } from "../api";

const backgroundStyle = {
  position: "fixed",
  inset: 0,
  background: "rgba(0, 0, 0, 0.4)",
  overflow: "auto",
};

const boxStyle = {
  width: 400,
  margin: "100px auto",
  padding: 20,
  background: "white",
};

function EquipmentDetailModal({ equipmentId, isAdmin, onClose }) {
  const [equipment, setEquipment] = useState(null);
  const [equipmentNm, setEquipmentNm] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getEquipment() {
      try {
        const res = await api.get("/equipment/" + equipmentId);
        setEquipment(res.data);
        setEquipmentNm(res.data.equipmentNm);
      } catch (err) {
        setError(getErrorMessage(err, "장비를 불러오지 못했습니다."));
      }
    }

    getEquipment();
  }, [equipmentId]);

  async function updateEquipment() {
    try {
      await api.post("/admin/equipment/update/" + equipmentId, {
        equipmentNm: equipmentNm,
      });
      onClose();
    } catch (err) {
      setError(getErrorMessage(err, "장비 수정에 실패했습니다."));
    }
  }

  async function deleteEquipment() {
    if (!window.confirm("장비를 폐기하시겠습니까?")) {
      return;
    }

    try {
      await api.post("/admin/equipment/delete/" + equipmentId);
      onClose();
    } catch (err) {
      setError(getErrorMessage(err, "장비 폐기에 실패했습니다."));
    }
  }

  return (
    <div style={backgroundStyle}>
      <div style={boxStyle}>
        <h3>{isEdit ? "장비 수정" : "장비 상세"}</h3>
        {equipment && (
          <div>
            <p>카테고리: {equipment.categoryNm}</p>
            <p>모델명: {equipment.modelNm}</p>
            <p>
              장비명:{" "}
              {isEdit ? (
                <input
                  aria-label="장비명"
                  value={equipmentNm}
                  onChange={(e) => setEquipmentNm(e.target.value)}
                  maxLength={100}
                />
              ) : (
                equipment.equipmentNm
              )}
            </p>
            <p>자산번호: {equipment.assetNo}</p>
            <p>상태: {equipment.statusCd}</p>
            <p>구성품</p>
            <table border="1">
              <thead>
                <tr>
                  <th>구성품명</th>
                  <th>수량</th>
                </tr>
              </thead>
              <tbody>
                {equipment.components.map((c) => (
                  <tr key={c.equipmentComponentsId}>
                    <td>{c.equipmentComponentsNm}</td>
                    <td>{c.equipmentComponentsCnt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>최근 대여</p>
            <table border="1">
              <thead>
                <tr>
                  <th>대여자</th>
                  <th>대여일</th>
                  <th>반납일</th>
                </tr>
              </thead>
              <tbody>
                {equipment.rentals.map((r) => (
                  <tr key={r.rentalDetailsId}>
                    <td>{r.userNm}</td>
                    <td>{r.startDt}</td>
                    <td>{r.returnDt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>최근 수리</p>
            <table border="1">
              <thead>
                <tr>
                  <th>업체</th>
                  <th>수리 시작일</th>
                  <th>수리 종료일</th>
                  <th>수리 가격</th>
                </tr>
              </thead>
              <tbody>
                {equipment.repairs.map((r) => (
                  <tr key={r.repairHistoryId}>
                    <td>{r.vendorNm}</td>
                    <td>{r.startDt}</td>
                    <td>{r.endDt}</td>
                    <td>{r.repairCost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {error && <p>{error}</p>}
        <br />
        <button onClick={onClose}>닫기</button>{" "}
        {isAdmin && equipment && !isEdit && (
          <button onClick={() => setIsEdit(true)}>수정</button>
        )}
        {isEdit && <button onClick={deleteEquipment}>폐기</button>}{" "}
        {isEdit && <button onClick={updateEquipment}>저장</button>}
      </div>
    </div>
  );
}

export default EquipmentDetailModal;
