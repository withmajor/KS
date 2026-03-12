import React from 'react';

interface DataSheetErrorProps {
  onRetry: () => void;
  sheetName: string;
}

const DataSheetError: React.FC<DataSheetErrorProps> = ({ onRetry, sheetName }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4 md:p-8 text-center bg-orange-50">
      <div className="w-16 h-16 flex items-center justify-center bg-orange-100 rounded-full mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V7a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-orange-800 mb-2">데이터 시트 설정 오류</h2>
      <p className="text-orange-700 mb-6 max-w-lg">
        서버 연결은 성공했습니다! 하지만 Google 스프레드시트에서 <strong className="font-semibold">'{sheetName}'</strong> 라는 이름의 시트를 찾을 수 없습니다.
      </p>

      <div className="bg-white p-6 rounded-lg shadow-lg border border-slate-200 text-left w-full max-w-2xl">
        <h3 className="font-bold text-lg text-slate-800 mb-3">해결 방법</h3>
        <p className="text-sm text-slate-600 mb-4">
          데이터를 읽어오려면, 데이터가 입력된 시트의 이름이 정확히 <strong className="text-blue-600 bg-blue-50 px-1 rounded-md">'{sheetName}'</strong> 이어야 합니다. (대소문자 포함)
        </p>
        
        <div className="bg-slate-50 p-4 rounded-md border border-slate-300">
            <p className="font-semibold text-slate-700">아래와 같이 시트 탭의 이름이 정확한지 확인해주세요:</p>
            <div className="mt-3 p-2 bg-slate-200 rounded-md">
                <p className="text-center text-sm text-slate-600">[시트 하단의 탭 모양 예시]</p>
                <div className="flex justify-center items-center space-x-1 mt-2 p-2 bg-white rounded">
                    <span className="px-3 py-1 border-b-2 border-slate-400 text-slate-500">다른시트</span>
                    <span className="px-3 py-1 border-b-4 border-blue-600 bg-blue-100 text-blue-700 font-bold rounded-t-md">{sheetName}</span>
                    <span className="px-3 py-1 border-b-2 border-slate-400 text-slate-500">또다른시트</span>
                </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">
                만약 다른 이름으로 되어있다면, 시트 탭을 더블클릭하여 이름을 <strong className="font-semibold text-blue-600">'{sheetName}'</strong> (으)로 변경한 후 다시 시도해주세요.
            </p>
        </div>

      </div>

      <button
        onClick={onRetry}
        className="mt-8 bg-blue-600 text-white font-bold py-3 px-8 rounded-md hover:bg-blue-700 transition-transform transform hover:scale-105"
      >
        시트 이름을 확인했습니다. (재시도)
      </button>
    </div>
  );
};

export default DataSheetError;