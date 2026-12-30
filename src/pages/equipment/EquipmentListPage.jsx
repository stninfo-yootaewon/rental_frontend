import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../../api";
import EquipmentModal from "../../components/EquipmentModal";
import EquipmentDetailModal from "../../components/EquipmentDetailModal";

function EquipmentListPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [categories, setCategories] = useState([]);
  const [models, setModels] = useState([]);
  const [equipmentList, setEquipmentList] = useState([]);
  const [totalPage, setTotalPage] = useState(1);
  const [filter, setFilter] = useState({
    categoryId: "",
    modelId: "",
    statusCd: "",
    equipmentNm: "",
    sort: "",
  });
  const [search, setSearch] = useState({ page: 1 });
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    async function getOptions() {
      try {
        const userRes = await api.get("/auth/me");
        setIsAdmin(userRes.data.roleCd === "ADMIN");
        const categoryRes = await api.get("/category");
        setCategories(categoryRes.data);
        const modelRes = await api.get("/equipment/model");
        setModels(modelRes.data);
      } catch (err) {
        setError(getErrorMessage(err, "검색 조건을 불러오지 못했습니다."));
      }
    }

    getOptions();
  }, []);

  // 검색 조건이나 페이지가 바뀌면 목록을 다시 가져온다
  useEffect(() => {
    async function getEquipmentList() {
      try {
        const res = await api.get("/equipment", { params: search });
        if (res.data.list.length === 0 && search.page > 1) {
          setSearch({ ...search, page: 1 });
          return;
        }
        setEquipmentList(res.data.list);
        setTotalPage(res.data.totalPage);
        setError("");
      } catch (err) {
        setError(getErrorMessage(err, "장비 목록을 불러오지 못했습니다."));
      }
    }

    getEquipmentList();
  }, [search]);

  const pages = [];
  for (let i = 1; i <= totalPage; i++) {
    pages.push(i);
  }

  function changeFilter(e) {
    setFilter({ ...filter, [e.target.name]: e.target.value });
  }

  function closeModal() {
    setShowModal(false);
    setSelectedId(null);
    setSearch({ ...search });
  }

  return (
    <div>
      <button onClick={() => navigate("/")}>메인으로</button>
      <h2>장비 목록</h2>
      <select
        name="categoryId"
        aria-label="카테고리 검색"
        value={filter.categoryId}
        onChange={changeFilter}
      >
        <option value="">카테고리 전체</option>
        {categories.map((c) => (
          <option key={c.categoryId} value={c.categoryId}>
            {c.categoryNm}
          </option>
        ))}
      </select>
      <select
        name="modelId"
        aria-label="모델 검색"
        value={filter.modelId}
        onChange={changeFilter}
      >
        <option value="">모델 전체</option>
        {models.map((m) => (
          <option key={m.modelId} value={m.modelId}>
            {m.modelNm}
          </option>
        ))}
      </select>
      <select
        name="statusCd"
        aria-label="상태 검색"
        value={filter.statusCd}
        onChange={changeFilter}
      >
        <option value="">상태 전체</option>
        <option value="AVAILABLE">AVAILABLE</option>
        <option value="RENTED">RENTED</option>
        <option value="REPAIR">REPAIR</option>
      </select>
      <input
        name="equipmentNm"
        placeholder="장비명"
        value={filter.equipmentNm}
        onChange={changeFilter}
      />
      <select
        name="sort"
        aria-label="정렬"
        value={filter.sort}
        onChange={changeFilter}
      >
        <option value="">최신순</option>
        <option value="name">장비명순</option>
        <option value="assetNo">자산번호순</option>
      </select>
      <button onClick={() => setSearch({ ...filter, page: 1 })}>검색</button>{" "}
      {isAdmin && (
        <button onClick={() => setShowModal(true)}>장비 등록</button>
      )}
      {error && <p>{error}</p>}
      <table border="1">
        <thead>
          <tr>
            <th>자산번호</th>
            <th>장비명</th>
            <th>카테고리</th>
            <th>모델</th>
            <th>상태</th>
            <th>대여자</th>
            <th>관리</th>
          </tr>
        </thead>
        <tbody>
          {equipmentList.map((equipment) => (
            <tr key={equipment.equipmentId}>
              <td>{equipment.assetNo}</td>
              <td>{equipment.equipmentNm}</td>
              <td>{equipment.categoryNm}</td>
              <td>{equipment.modelNm}</td>
              <td>{equipment.statusCd}</td>
              <td>{equipment.renter}</td>
              <td>
                <button onClick={() => setSelectedId(equipment.equipmentId)}>
                  상세
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => setSearch({ ...search, page: page })}
          disabled={page === search.page}
        >
          {page}
        </button>
      ))}
      {showModal && (
        <EquipmentModal
          categories={categories}
          models={models}
          onClose={closeModal}
        />
      )}
      {selectedId && (
        <EquipmentDetailModal
          equipmentId={selectedId}
          isAdmin={isAdmin}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default EquipmentListPage;
