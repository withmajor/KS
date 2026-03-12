
import React, { useState, useEffect } from 'react';
import { authenticate, getLoginOptions } from '../services/authService';
import LoadingSpinner from './LoadingSpinner';

interface LoginScreenProps {
  onLoginSuccess: (productType: string) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [id, setId] = useState('major');
  const [password, setPassword] = useState('0000');
  const [product, setProduct] = useState('');
  const [productOptions, setProductOptions] = useState<string[]>([]);
  
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOptionsLoading, setIsOptionsLoading] = useState(true);

  useEffect(() => {
    const fetchOptions = async () => {
        try {
            const options = await getLoginOptions();
            if (options && options.length > 0) {
                setProductOptions(options);
                setProduct(options[0]);
            }
        } catch (err) {
            console.error("옵션을 불러오는데 실패했습니다:", err);
            // API 실패 시 기본 옵션이라도 출력되게 설정
            setProductOptions(['복층유리', '창호']); 
        } finally {
            setIsOptionsLoading(false);
        }
    };
    fetchOptions();
}, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    // Authenticate with selected product
    const result = await authenticate(id, password, product);
    setIsLoading(false);
    
    if (result.success) {
      onLoginSuccess(result.productType || product || '복층유리');
    } else {
      setError(result.message || '아이디, 비밀번호 또는 품목을 확인해주세요.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full bg-slate-100 p-8">
      <header className="text-center mb-10">
        <h1 className="text-3xl font-bold text-blue-800">KS 성적서 조회 시스템</h1>
        <p className="text-slate-500 mt-2">로그인하여 성적서를 관리하세요.</p>
      </header>
      <form onSubmit={handleLogin} className="w-full max-w-sm bg-white p-8 rounded-lg shadow-md">
        
        {/* Product Type Dropdown */}
        <div className="mb-6">
          <label className="block text-slate-700 text-sm font-bold mb-2" htmlFor="product">
            생산 품목 (부서)
          </label>
          <div className="relative">
              <select
                id="product"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                className="shadow border rounded w-full py-3 px-4 text-slate-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
                disabled={isOptionsLoading}
              >
                {isOptionsLoading && <option>로딩 중...</option>}
                {!isOptionsLoading && productOptions.length === 0 && <option value="">옵션 없음 (직접 입력)</option>}
                {productOptions.map((opt, idx) => (
                    <option key={idx} value={opt}>{opt}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-700">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-slate-700 text-sm font-bold mb-2" htmlFor="username">
            ID
          </label>
          <input
            id="username"
            type="text"
            value={id}
            onChange={(e) => setId(e.target.value)}
            className="shadow appearance-none border rounded w-full py-3 px-4 text-slate-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="아이디"
          />
        </div>
        <div className="mb-6">
          <label className="block text-slate-700 text-sm font-bold mb-2" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="shadow appearance-none border rounded w-full py-3 px-4 text-slate-700 mb-3 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="비밀번호"
          />
        </div>
        {error && <p className="text-red-500 text-xs italic mb-4">{error}</p>}
        <div className="flex items-center justify-between">
          <button
            type="submit"
            disabled={isLoading || isOptionsLoading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg w-full focus:outline-none focus:shadow-outline transition-colors duration-300 disabled:bg-slate-400 flex items-center justify-center"
          >
            {isLoading ? <LoadingSpinner /> : '로그인'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default LoginScreen;
