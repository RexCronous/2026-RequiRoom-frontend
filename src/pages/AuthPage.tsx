import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './../assets/index.css';
import { apiFetch } from '../services/api';

interface AuthForm {
  email: string;
  password: string;
  fullName?: string;
}

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState<AuthForm>({ email: '', password: '', fullName: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setError('');
    try {
      const url = isLogin ? '/api/user/login' : '/api/user/register';
      const res = await apiFetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      console.log(data);
      
      if (!res.ok) throw new Error(data.message || 'Authentication failed');
      localStorage.setItem('token', data.data.token);
      localStorage.setItem('user', JSON.stringify(data.data.user));
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '3rem auto', padding: 24, border: '1px solid #ccc', borderRadius: 8 }}>
      <h2>{isLogin ? 'Login' : 'Sign Up'}</h2>
      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <div>
            <label>Name</label>
            <input name="fullName" value={form.fullName} onChange={handleChange} required />
          </div>
        )}
        <div>
          <label>Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </div>
        <div>
          <label>Password</label>
          <input name="password" type="password" value={form.password} onChange={handleChange} required />
        </div>
        {error && <div style={{ color: 'red', margin: '8px 0' }}>{error}</div>}
        <button type="submit" style={{ marginTop: 16 }}>{isLogin ? 'Login' : 'Sign Up'}</button>
      </form>
      <div style={{ marginTop: 16 }}>
        <button onClick={() => setIsLogin(!isLogin)} style={{ fontSize: 12, background: 'none', border: 'none', color: '#007bff', cursor: 'pointer' }}>
          {isLogin ? 'Need an account? Sign Up' : 'Already have an account? Login'}
        </button>
      </div>
    </div>
  );
}
