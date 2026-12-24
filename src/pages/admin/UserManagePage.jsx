import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../../api";
import ApproveModal from "../../components/ApproveModal";
import RejectModal from "../../components/RejectModal";

function UserManagePage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [userList, setUserList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedApproveUser, setSelectedApproveUser] = useState(null);
  const [selectedRejecttUser, setSelectedRejectUser] = useState(null);
  const [groups, setGroups] = useState([]);
  const [headId, setHeadId] = useState("");
  const [deptId, setDeptId] = useState("");
  const [teamId, setTeamId] = useState("");

  useEffect(() => {
    async function getUserList() {
      try {
        const userRes = await api.get("/admin/users");
        setUserList(userRes.data);
        const groupRes = await api.get("/group");
        setGroups(groupRes.data);
      } catch (err) {
        setError(getErrorMessage(err, "사용자 목록을 불러오지 못했습니다."));
      }
      setLoading(false);
    }

    getUserList();
  }, [selectedApproveUser, selectedRejecttUser]);

  const heads = groups.filter((g) => g.upperGroupId === null);
  const depts = groups.filter((g) => String(g.upperGroupId) === headId);
  const teams = groups.filter((g) => String(g.upperGroupId) === deptId);

  const selectedId = teamId || deptId || headId;

  function getUpperId(id) {
    const group = groups.find((g) => g.groupId === id);
    if (!group) {
      return null;
    }
    return group.upperGroupId;
  }

  let filteredUsers = userList;
  if (selectedId !== "") {
    filteredUsers = userList.filter((user) => {
      const upperId = getUpperId(user.groupId);
      const topId = getUpperId(upperId);
      return (
        String(user.groupId) === selectedId ||
        String(upperId) === selectedId ||
        String(topId) === selectedId
      );
    });
  }

  function changeHead(e) {
    setHeadId(e.target.value);
    setDeptId("");
    setTeamId("");
  }

  function changeDept(e) {
    setDeptId(e.target.value);
    setTeamId("");
  }

  function goToMain() {
    navigate("/");
  }

  function showApproveModal(user) {
    setSelectedApproveUser(user);
  }

  function showRejectModal(user) {
    setSelectedRejectUser(user);
  }

  function closeModal() {
    setSelectedApproveUser(null);
    setSelectedRejectUser(null);
  }

  return (
    <div>
      <button onClick={goToMain}>메인으로</button>
      <h2>사용자 관리</h2>
      <select aria-label="본부" value={headId} onChange={changeHead}>
        <option value="">본부 선택</option>
        {heads.map((g) => (
          <option key={g.groupId} value={g.groupId}>
            {g.groupNm}
          </option>
        ))}
      </select>
      <select
        aria-label="부서"
        value={deptId}
        onChange={changeDept}
        disabled={depts.length === 0}
      >
        <option value="">부서 선택</option>
        {depts.map((g) => (
          <option key={g.groupId} value={g.groupId}>
            {g.groupNm}
          </option>
        ))}
      </select>
      <select
        aria-label="팀"
        value={teamId}
        onChange={(e) => setTeamId(e.target.value)}
        disabled={teams.length === 0}
      >
        <option value="">팀 선택</option>
        {teams.map((g) => (
          <option key={g.groupId} value={g.groupId}>
            {g.groupNm}
          </option>
        ))}
      </select>
      {error && <p>{error}</p>}
      {loading && <p>불러오는 중...</p>}
      <table border="1">
        <thead>
          <tr>
            <th>사번</th>
            <th>이름</th>
            <th>이메일</th>
            <th>소속</th>
            <th>권한</th>
            <th>상태</th>
            <th>반려 사유</th>
            <th>조작</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map((user) => (
            <tr key={user.userId}>
              <td>{user.empNo}</td>
              <td>{user.userNm}</td>
              <td>{user.email}</td>
              <td>{user.deptNm}</td>
              <td>{user.statusCd === "ACTIVE" ? user.roleCd : "없음"}</td>
              <td>{user.statusCd}</td>
              <td>{user.rejectRsn}</td>
              {"PENDING" !== user.statusCd ? (
                <td></td>
              ) : (
                <td>
                  <button onClick={() => showRejectModal(user)}>반려</button>{" "}
                  <button onClick={() => showApproveModal(user)}>승인</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {selectedApproveUser && (
        <ApproveModal user={selectedApproveUser} onClose={closeModal} />
      )}
      {selectedRejecttUser && (
        <RejectModal user={selectedRejecttUser} onClose={closeModal} />
      )}
    </div>
  );
}

export default UserManagePage;
