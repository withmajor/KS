
import React from 'react';

interface DeploymentErrorProps {
  onRetry: () => void;
}

const DeploymentError: React.FC<DeploymentErrorProps> = ({ onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4 md:p-8 text-center bg-red-50">
      <div className="w-16 h-16 flex items-center justify-center bg-red-100 rounded-full mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-red-800 mb-2">서버 연결 실패: 최종 점검</h2>
      <p className="text-red-700 mb-6 max-w-2xl">
        모든 설정을 올바르게 하셨음에도 이 화면이 보인다면, 아래 <strong className="font-semibold">3가지 최종 체크리스트</strong>를 통해 문제의 원인을 반드시 찾을 수 있습니다.
      </p>

      <div className="bg-white p-6 rounded-lg shadow-lg border border-slate-200 text-left w-full max-w-3xl space-y-4">
        
        {/* Checklist Item 1: URL Check */}
        <div>
          <h3 className="font-bold text-lg text-slate-800">1. URL이 정확한가요? (`/exec` 확인)</h3>
          <p className="text-sm text-slate-600 mt-1">
            `config.ts` 파일의 URL은 반드시 <strong className="text-green-600 bg-green-100 px-1 rounded">/exec</strong>로 끝나야 합니다. <strong className="text-red-600 bg-red-100 px-1 rounded">/dev</strong>로 끝나면 안됩니다.
          </p>
          <div className="mt-2 p-2 bg-slate-100 rounded text-xs font-mono">
             <p className="text-green-700"><strong>[올바른 예]</strong> .../AKfyc...<span className="font-bold">/exec</span></p>
             <p className="text-red-700 mt-1"><strong>[잘못된 예]</strong> .../AKfyc...<span className="font-bold">/dev</span></p>
          </div>
        </div>

        {/* Checklist Item 2: Access Permission Check */}
        <div>
          <h3 className="font-bold text-lg text-slate-800 mt-4">2. 액세스 권한이 '모든 사용자'인가요?</h3>
           <p className="text-sm text-slate-600 mt-1">
            'Google 계정이 있는 모든 사용자'는 이름이 비슷하지만 <strong className="underline">완전히 다른 설정</strong>입니다. 반드시 아래와 같이 <strong className="text-green-600 bg-green-100 px-1 rounded">'모든 사용자'</strong>여야 합니다.
          </p>
           <div className="mt-2 p-3 bg-slate-100 rounded text-center font-bold text-green-800 border">
             액세스 권한이 있는 사용자: 모든 사용자 (Anyone)
           </div>
        </div>

        {/* Checklist Item 3: Server Log Check */}
        <div>
           <h3 className="font-bold text-lg text-slate-800 mt-4">3. 서버에 숨겨진 오류가 있나요? (실행 로그 확인)</h3>
           <p className="text-sm text-slate-600 mt-1">
             위 2가지가 확실하다면, 스크립트 자체가 실행되다가 내부적으로 오류를 내뱉는 것입니다. 아래 방법으로 숨겨진 오류를 직접 확인해주세요.
           </p>
           <ol className="list-decimal list-inside text-sm text-slate-700 mt-2 space-y-1 bg-slate-50 p-3 rounded border">
             <li>Apps Script 편집기 왼쪽 메뉴에서 <strong className="text-blue-600">📊 실행</strong> 아이콘을 클릭합니다.</li>
             <li>최근 실행 목록에 <strong className="text-red-600">빨간색 '실패'</strong> 또는 '시간 초과'가 있는지 확인합니다.</li>
             <li>'실패' 기록을 클릭하면, 서버에서 발생한 <strong className="underline">정확한 오류 메시지</strong>를 볼 수 있습니다. (예: `Cannot read properties of null`)</li>
           </ol>
           <p className="text-xs text-slate-500 mt-2">자세한 방법은 프로젝트의 `INSTRUCTIONS.md` 파일 하단을 참고하세요.</p>
        </div>

      </div>

      <button
        onClick={onRetry}
        className="mt-8 bg-blue-600 text-white font-bold py-3 px-8 rounded-md hover:bg-blue-700 transition-transform transform hover:scale-105"
      >
        체크리스트를 모두 확인 후 재시도
      </button>
    </div>
  );
};

export default DeploymentError;
