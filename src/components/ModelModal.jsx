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

function ModelModal({ model, categories, onClose }) {
  const [modelNm, setModelNm] = useState(model ? model.modelNm : "");
  const [categoryId, setCategoryId] = useState(model ? model.categoryId : "");
  const [components, setComponents] = useState(model ? model.components : []);
  const [error, setError] = useState("");

  function addComponent() {
    setComponents([
      ...components,
      { modelComponentsNm: "", modelComponentsCnt: 1 },
    ]);
  }

  function removeComponent(index) {
    const list = [...components];
    list.splice(index, 1);
    setComponents(list);
  }

  function changeComponent(index, name, count) {
    const list = [...components];
    list[index] = { modelComponentsNm: name, modelComponentsCnt: count };
    setComponents(list);
  }

  async function save(e) {
    e.preventDefault();
    const data = {
      modelNm: modelNm,
      categoryId: categoryId,
      components: components,
    };

    try {
      if (model === null) {
        await api.post("/admin/model/create", data);
      } else {
        await api.post("/admin/model/update/" + model.modelId, data);
      }
      onClose();
    } catch (err) {
      setError(getErrorMessage(err, "저장에 실패했습니다."));
    }
  }

  return (
    <div style={backgroundStyle}>
      <div style={boxStyle}>
        <h3>{model ? "모델 수정" : "모델 등록"}</h3>
        <form onSubmit={save}>
          <p>
            카테고리:{" "}
            <select
              aria-label="카테고리"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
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
            모델명:{" "}
            <input
              aria-label="모델명"
              value={modelNm}
              onChange={(e) => setModelNm(e.target.value)}
              maxLength={50}
              required
            />
          </p>
          <p>
            구성품{" "}
            <button type="button" onClick={addComponent}>
              구성품 추가
            </button>
          </p>
          {components.map((c, index) => (
            <div key={index}>
              <input
                placeholder="구성품명"
                value={c.modelComponentsNm}
                onChange={(e) =>
                  changeComponent(index, e.target.value, c.modelComponentsCnt)
                }
                maxLength={50}
                required
              />
              <input
                type="number"
                aria-label="수량"
                min="1"
                value={c.modelComponentsCnt}
                onChange={(e) =>
                  changeComponent(index, c.modelComponentsNm, e.target.value)
                }
                required
              />
              <button type="button" onClick={() => removeComponent(index)}>
                삭제
              </button>
            </div>
          ))}
          {error && <p>{error}</p>}
          <button type="button" onClick={onClose}>
            취소
          </button>{" "}
          <button type="submit">저장</button>
        </form>
      </div>
    </div>
  );
}

export default ModelModal;
