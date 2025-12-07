import { useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

export function AuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const processedRef = useRef(false);

  useEffect(() => {
    const code = searchParams.get('code');

    if (code && !processedRef.current) {
      processedRef.current = true;
      
      axios.get(`${API_URL}/auth/github/callback?code=${code}`)
        .then((response) => {
          console.log('Login success:', response.data);
          // Здесь можно сохранить данные пользователя, например в контекст или localStorage
          localStorage.setItem('user', JSON.stringify(response.data));
          navigate('/'); // Редирект на главную после логина
        })
        .catch((error) => {
          console.error('Login failed:', error);
          navigate('/login?error=auth_failed');
        });
    } else if (!code) {
      navigate('/login');
    }
  }, [searchParams, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fdfbf7]">
      <div className="text-stone-600">Authenticating...</div>
    </div>
  );
}

