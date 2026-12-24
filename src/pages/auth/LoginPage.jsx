import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api, { getErrorMessage } from '../../api';

function LoginPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function login(e) {
        e.preventDefault();
        setLoading(true);

        try {
            await api.post('/auth/login', {
                email: email,
                password: password,
            });
            navigate('/');
        } catch (err) {
            setError(getErrorMessage(err, '로그인에 실패했습니다.'));
        }

        setLoading(false);
    }

    return (
        <div>
            <h2>로그인</h2>
            <form onSubmit={login}>
                <input type="email" placeholder="이메일" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="비밀번호" value={password} onChange={(e) => setPassword(e.target.value)} required />
                {error && <p>{error}</p>}
                <button type="submit" disabled={loading}>{loading ? '로그인 중...' : '로그인'}</button>
            </form>
            <p>계정이 없나요? <Link to="/signup">회원가입</Link></p>
        </div>
    );
}

export default LoginPage;
