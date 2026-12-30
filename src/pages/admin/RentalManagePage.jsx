import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../../api";

function RentalManagePage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [rentalList, setRentalList] = useState([]);

  async function getRentalList() {
    try {
      const res = await api.get("/admin/rental");
      setRentalList(res.data);
    } catch (err) {
      setError(getErrorMessage(err, "대여 목록을 불러오지 못했습니다."));
    }
  }

  useEffect(() => {
    getRentalList();
  }, []);

  async function approve(rental) {
    try {
      await api.post("/admin/rental/approve/" + rental.rentalRequestId);
      setError("");
    } catch (err) {
      setError(getErrorMessage(err, "승인에 실패했습니다."));
    }
    getRentalList();
  }

  async function reject(rental) {
    const rejectRsn = window.prompt("반려 사유를 입력하세요.");
    if (rejectRsn === null) {
      return;
    }

    try {
      await api.post("/admin/rental/reject/" + rental.rentalRequestId, {
        rejectRsn: rejectRsn,
      });
      setError("");
    } catch (err) {
      setError(getErrorMessage(err, "반려에 실패했습니다."));
    }
    getRentalList();
  }

  return (
    <div>
      <button onClick={() => navigate("/")}>메인으로</button>
      <h2>대여 승인 관리</h2>
      {error && <p>{error}</p>}
      <table border="1">
        <thead>
          <tr>
            <th>신청번호</th>
            <th>신청자</th>
            <th>장비</th>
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
                {rental.userNm} ({rental.deptNm})
              </td>
              <td>{rental.equipments.map((e) => e.equipmentNm).join(", ")}</td>
              <td>
                {rental.startDt} ~ {rental.endDt}
              </td>
              <td>{rental.statusCd}</td>
              <td>{rental.rejectRsn}</td>
              <td>
                {rental.statusCd === "REQUESTED" && (
                  <>
                    <button onClick={() => reject(rental)}>반려</button>{" "}
                    <button onClick={() => approve(rental)}>승인</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RentalManagePage;
