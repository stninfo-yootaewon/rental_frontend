import { useState } from "react";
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

function EquipmentModal({ categories, models, onClose }) {
  const [categoryId, setCategoryId] = useState("");
  const [modelId, setModelId] = useState("");
  const [equipmentNm, setEquipmentNm] = useState("");
  const [assetNo, setAssetNo] = useState("");
  const [checkMessage, setCheckMessage] = useState("");
  const [error, setError] = useState("");

  const categoryModels = models.filter(
    (m) => String(m.categoryId) === categoryId
  );
  const selectedModel = models.find((m) => String(m.modelId) === modelId);

  function changeCategory(e) {
    setCategoryId(e.target.value);
    setModelId("");
  }

  function changeAssetNo(e) {
    setAssetNo(e.target.value);
    setCheckMessage("");
  }

  async function checkAssetNo() {
    if (assetNo.trim() === "") {
      setCheckMessage("자산번호를 입력하세요.");
      return;
    }

    try {
      const res = await api.get("/admin/equipment/check", {
        params: { assetNo: assetNo },
      });
      setCheckMessage(res.data);
    } catch (err) {
      setCheckMessage(getErrorMessage(err, "중복 확인에 실패했습니다."));
    }
  }

  async function save(e) {
    e.preventDefault();
    try {
      await api.post("/admin/equipment/create", {
        modelId: modelId,
        equipmentNm: equipmentNm,
        assetNo: assetNo,
      });
      onClose();
    } catch (err) {
      setError(getErrorMessage(err, "장비 등록에 실패했습니다."));
    }
  }

  return (
    <div style={backgroundStyle}>
      <div style={boxStyle}>
        <h3>장비 등록</h3>
        <form onSubmit={save}>
          <p>
            카테고리:{" "}
            <select
              aria-label="카테고리"
              value={categoryId}
              onChange={changeCategory}
              required
            >
              <option value="">카테고리 선택</option>
              {categories.map((c) => (
                <option key={c.categoryId} value={c.categoryId}>
                  {c.categoryNm}
                </option>
              ))}
            </select>
          </p>
          <p>
            모델:{" "}
            <select
              aria-label="모델"
              value={modelId}
              onChange={(e) => setModelId(e.target.value)}
              required
            >
              <option value="">모델 선택</option>
              {categoryModels.map((m) => (
                <option key={m.modelId} value={m.modelId}>
                  {m.modelNm}
                </option>
              ))}
            </select>
          </p>
          <p>
            장비명:{" "}
            <input
              aria-label="장비명"
              value={equipmentNm}
              onChange={(e) => setEquipmentNm(e.target.value)}
              maxLength={100}
              required
            />
          </p>
          <p>
            자산번호:{" "}
            <input
              aria-label="자산번호"
              value={assetNo}
              onChange={changeAssetNo}
              maxLength={50}
              required
            />{" "}
            <button type="button" onClick={checkAssetNo}>
              중복 확인
            </button>
          </p>
          {checkMessage && <p>{checkMessage}</p>}
          <p>구성품</p>
          <table border="1">
            <thead>
              <tr>
                <th>구성품명</th>
                <th>수량</th>
              </tr>
            </thead>
            <tbody>
              {selectedModel &&
                selectedModel.components.map((c) => (
                  <tr key={c.modelComponentsId}>
                    <td>{c.modelComponentsNm}</td>
                    <td>{c.modelComponentsCnt}</td>
                  </tr>
                ))}
            </tbody>
          </table>
          {error && <p>{error}</p>}
          <br />
          <button type="button" onClick={onClose}>
            취소
          </button>{" "}
          <button type="submit">등록</button>
        </form>
      </div>
    </div>
  );
}

export default EquipmentModal;
