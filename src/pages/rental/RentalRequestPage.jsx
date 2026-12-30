import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../../api";

function RentalRequestPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [equipmentList, setEquipmentList] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [selectedList, setSelectedList] = useState([]);
  const [startDt, setStartDt] = useState("");
  const [endDt, setEndDt] = useState("");
  const selectedIds = selectedList.map((s) => s.equipmentId);

  useEffect(() => {
    async function getEquipmentList() {
      try {
        const res = await api.get("/equipment", { params: { page: page } });
        setEquipmentList(res.data.list);
        setTotalPage(res.data.totalPage);
      } catch (err) {
        setError(getErrorMessage(err, "장비 목록을 불러오지 못했습니다."));
      }
    }

    getEquipmentList();
  }, [page]);

  const pages = [];
  for (let i = 1; i <= totalPage; i++) {
    pages.push(i);
  }

  function add(equipment) {
    setSelectedList([...selectedList, equipment]);
  }

  function remove(equipment) {
    setSelectedList(
      selectedList.filter((s) => s.equipmentId !== equipment.equipmentId),
    );
  }

  async function requestRental() {
    try {
      await api.post("/rental/create", {
        startDt: startDt,
        endDt: endDt,
        equipmentIds: selectedIds,
      });
      navigate("/rental/my");
    } catch (err) {
      setError(getErrorMessage(err, "대여 신청에 실패했습니다."));
    }
  }

  return (
    <div>
      <button onClick={() => navigate("/")}>메인으로</button>
      <h2>대여 신청</h2>
      <table border="1">
        <thead>
          <tr>
            <th>자산번호</th>
            <th>장비명</th>
            <th>모델</th>
            <th>상태</th>
            <th>선택</th>
          </tr>
        </thead>
        <tbody>
          {equipmentList.map((equipment) => (
            <tr key={equipment.equipmentId}>
              <td>{equipment.assetNo}</td>
              <td>{equipment.equipmentNm}</td>
              <td>{equipment.modelNm}</td>
              <td>{equipment.statusCd}</td>
              <td>
                {selectedIds.includes(equipment.equipmentId) ? (
                  <button onClick={() => remove(equipment)}>빼기</button>
                ) : (
                  <button onClick={() => add(equipment)}>담기</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {pages.map((p) => (
        <button key={p} onClick={() => setPage(p)} disabled={p === page}>
          {p}
        </button>
      ))}
      <p>
        신청 장비 (최대 5대):{" "}
        {selectedList.map((s) => s.equipmentNm).join(", ")}
      </p>
      <p>
        대여 기간 (최대 14일):{" "}
        <input
          type="date"
          aria-label="시작일"
          value={startDt}
          onChange={(e) => setStartDt(e.target.value)}
        />{" "}
        ~{" "}
        <input
          type="date"
          aria-label="종료일"
          value={endDt}
          onChange={(e) => setEndDt(e.target.value)}
        />
      </p>
      {error && <p>{error}</p>}
      <button onClick={requestRental}>대여 신청</button>
    </div>
  );
}

export default RentalRequestPage;
