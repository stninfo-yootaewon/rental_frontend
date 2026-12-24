import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api, { getErrorMessage } from "../../api";

function SignUpPage() {
  const navigate = useNavigate();
  const [empNo, setEmpNo] = useState("");
  const [email, setEmail] = useState("");
  const [userNm, setUserNm] = useState("");
  const [groups, setGroups] = useState([]);
  const [headId, setHeadId] = useState("");
  const [deptId, setDeptId] = useState("");
  const [teamId, setTeamId] = useState("");
  const [password, setPassword] = useState("");
  const [passwordCheck, setPasswordCheck] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 화면이 처음 열릴 때 조직 목록을 가져온다
  useEffect(() => {
    async function getGroups() {
      try {
        const res = await api.get("/group");
        setGroups(res.data);
      } catch (err) {
        setError(getErrorMessage(err, "조직 목록을 불러오지 못했습니다."));
      }
    }

    getGroups();
  }, []);

  const heads = groups.filter((g) => g.upperGroupId === null);
  const depts = groups.filter((g) => String(g.upperGroupId) === headId);
  const teams = groups.filter((g) => String(g.upperGroupId) === deptId);

  function changeHead(e) {
    setHeadId(e.target.value);
    setDeptId("");
    setTeamId("");
  }

  function changeDept(e) {
    setDeptId(e.target.value);
    setTeamId("");
  }

  async function signUp(e) {
    e.preventDefault();
    if (password !== passwordCheck) {
      setError("비밀번호가 일치하지 않습니다.");
      return;
    }

    setLoading(true);

    try {
      await api.post("/auth/signup", {
        empNo: empNo,
        email: email,
        userNm: userNm,
        groupId: Number(teamId || deptId || headId),
        password: password,
      });
      alert(
        "회원가입 신청이 완료되었습니다. 관리자 승인 후 로그인할 수 있습니다.",
      );
      navigate("/login");
    } catch (err) {
      setError(getErrorMessage(err, "회원가입에 실패했습니다."));
    }

    setLoading(false);
  }

  return (
    <div>
      <h2>회원가입</h2>
      <form onSubmit={signUp}>
        <input
          placeholder="사번"
          value={empNo}
          onChange={(e) => setEmpNo(e.target.value)}
        />
        <input
          type="email"
          placeholder="이메일 (로그인 ID)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          placeholder="이름"
          value={userNm}
          onChange={(e) => setUserNm(e.target.value)}
          required
        />
        <select aria-label="본부" value={headId} onChange={changeHead} required>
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
          required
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
          required
        >
          <option value="">팀 선택</option>
          {teams.map((g) => (
            <option key={g.groupId} value={g.groupId}>
              {g.groupNm}
            </option>
          ))}
        </select>
        <input
          type="password"
          placeholder="비밀번호 (8자 이상)"
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="비밀번호 확인"
          value={passwordCheck}
          onChange={(e) => setPasswordCheck(e.target.value)}
          required
        />
        {error && <p>{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? "처리 중..." : "회원가입"}
        </button>
      </form>
      <p>
        이미 계정이 있나요? <Link to="/login">로그인</Link>
      </p>
    </div>
  );
}

export default SignUpPage;
