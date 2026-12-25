import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../../api";
import ModelModal from "../../components/ModelModal";

function ModelManagePage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [modelList, setModelList] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [modelNm, setModelNm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedModel, setSelectedModel] = useState(null);

  // 화면이 처음 열릴 때 카테고리와 모델 목록을 가져온다
  useEffect(() => {
    async function getModelList() {
      try {
        const categoryRes = await api.get("/category");
        setCategories(categoryRes.data);
        const modelRes = await api.get("/admin/model");
        setModelList(modelRes.data);
      } catch (err) {
        setError(getErrorMessage(err, "모델 목록을 불러오지 못했습니다."));
      }
    }

    getModelList();
  }, []);

  async function searchModel() {
    try {
      const res = await api.get("/admin/model", {
        params: { categoryId: categoryId, modelNm: modelNm },
      });
      setModelList(res.data);
      setError("");
    } catch (err) {
      setError(getErrorMessage(err, "모델 목록을 불러오지 못했습니다."));
    }
  }

  function goToMain() {
    navigate("/");
  }

  function showCreateModal() {
    setSelectedModel(null);
    setShowModal(true);
  }

  function showUpdateModal(model) {
    setSelectedModel(model);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    searchModel();
  }

  async function deleteModel(model) {
    if (!window.confirm("모델을 삭제하시겠습니까?")) {
      return;
    }

    try {
      await api.post("/admin/model/delete/" + model.modelId);
      searchModel();
    } catch (err) {
      setError(getErrorMessage(err, "모델 삭제에 실패했습니다."));
    }
  }

  return (
    <div>
      <button onClick={goToMain}>메인으로</button>
      <h2>모델 관리</h2>
      <select
        aria-label="카테고리 검색"
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
      >
        <option value="">카테고리 전체</option>
        {categories.map((c) => (
          <option key={c.categoryId} value={c.categoryId}>
            {c.categoryNm}
          </option>
        ))}
      </select>
      <input
        placeholder="모델명"
        value={modelNm}
        onChange={(e) => setModelNm(e.target.value)}
      />
      <button onClick={searchModel}>검색</button>{" "}
      <button onClick={showCreateModal}>모델 등록</button>
      {error && <p>{error}</p>}
      <table border="1">
        <thead>
          <tr>
            <th>카테고리</th>
            <th>모델명</th>
            <th>기본 구성품</th>
            <th>관리</th>
          </tr>
        </thead>
        <tbody>
          {modelList.map((model) => (
            <tr key={model.modelId}>
              <td>{model.categoryNm}</td>
              <td>{model.modelNm}</td>
              <td>
                {model.components.map((c) => (
                  <div key={c.modelComponentsId}>
                    {c.modelComponentsNm} {c.modelComponentsCnt}
                  </div>
                ))}
              </td>
              <td>
                <button onClick={() => showUpdateModal(model)}>수정</button>{" "}
                <button onClick={() => deleteModel(model)}>삭제</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {showModal && (
        <ModelModal
          model={selectedModel}
          categories={categories}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default ModelManagePage;
