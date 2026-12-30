import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../../api";
import EquipmentDetailModal from "../../components/EquipmentDetailModal";

function MyRentalPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [rentalList, setRentalList] = useState([]);
  const [equipmentId, setEquipmentId] = useState(null);

  // 대여 중인데 종료일이 끝났으면 연체
  function isOverdue(rental) {
    const end = new Date(rental.endDt + "T23:59:59");
    return rental.statusCd === "RENTED" && end < new Date();
  }

  async function getRentalList() {
    try {
      const res = await api.get("/rental/my");
      setRentalList(res.data);
    } catch (err) {
      setError(getErrorMessage(err, "대여 이력을 불러오지 못했습니다."));
    }
  }

  useEffect(() => {
    getRentalList();
  }, []);

  async function cancel(rental) {
    if (!window.confirm("신청을 취소하시겠습니까?")) {
      return;
    }

    try {
      await api.post("/rental/cancel/" + rental.rentalRequestId);
      setError("");
    } catch (err) {
      setError(getErrorMessage(err, "신청 취소에 실패했습니다."));
    }
    getRentalList();
  }

  return (
    <div>
      <button onClick={() => navigate("/")}>메인으로</button>
      <h2>내 대여 이력</h2>
      {error && <p>{error}</p>}
      <table border="1">
        <thead>
          <tr>
            <th>신청번호</th>
            <th>장비 (누르면 상세)</th>
            <th>대여 기간</th>
            <th>상태</th>
            <th>반려 사유</th>
            <th>관리</th>
          </tr>
        </thead>
        <tbody>
          {rentalList.map((rental) => (
            <tr key={rental.rentalRequestId}>
              <td>{rental.rentalRequestId}</td>
              <td>
                {rental.equipments.map((e) => (
                  <button
                    key={e.equipmentId}
                    onClick={() => setEquipmentId(e.equipmentId)}
                  >
                    {e.equipmentNm}
                  </button>
                ))}
              </td>
              <td>
                {rental.startDt} ~ {rental.endDt}
              </td>
              <td>
                {rental.statusCd}
                {isOverdue(rental) && (
                  <b style={{ color: "red" }}> 연체</b>
                )}
              </td>
              <td>{rental.rejectRsn}</td>
              <td>
                {rental.statusCd === "REQUESTED" && (
                  <button onClick={() => cancel(rental)}>신청 취소</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {equipmentId && (
        <EquipmentDetailModal
          equipmentId={equipmentId}
          isAdmin={false}
          onClose={() => setEquipmentId(null)}
        />
      )}
    </div>
  );
}

export default MyRentalPage;
