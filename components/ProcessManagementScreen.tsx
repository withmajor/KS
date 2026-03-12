
import React, { useState, useEffect } from 'react';
import BackButton from './BackButton';
import LoadingSpinner from './LoadingSpinner';
import { fetchProcessLogs, saveProcessLog } from '../services/processService';
import { ProcessLog } from '../types';

interface ProcessManagementScreenProps {
  onBack: () => void;
}

const ProcessManagementScreen: React.FC<ProcessManagementScreenProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'view' | 'write'>('view');
  const [logs, setLogs] = useState<ProcessLog[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Helper state for date picker
  const [dateInput, setDateInput] = useState<string>(new Date().toISOString().split('T')[0]);

  // Form State initialized with defaults (A-N)
  const [formData, setFormData] = useState<ProcessLog>({
    year: new Date().getFullYear().toString(),
    month: (new Date().getMonth() + 1).toString(),
    day: new Date().getDate().toString(),
    shift: '오전',
    washingTemp: '',
    fillingAmount: '적합',
    markPosition1: '',
    markPosition2: '',
    spacerMethod: '적합',
    spacerPosition: '',
    spacerThickness: '',
    gapDistance: '',
    sealingStatus: '적합',
    manager: ''
  });

  const loadLogs = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchProcessLogs(); 
      setLogs(data);
    } catch (err) {
      console.error(err);
      setError('데이터를 불러오는데 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'view') {
      loadLogs();
    }
  }, [activeTab]);

  // Handle Date Picker Change (Splits into Year, Month, Day)
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setDateInput(val);
    if (val) {
        const [y, m, d] = val.split('-');
        setFormData(prev => ({
            ...prev,
            year: y,
            month: parseInt(m).toString(),
            day: parseInt(d).toString()
        }));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.manager) {
      alert("관리자 이름을 입력해주세요.");
      return;
    }

    setIsLoading(true);
    try {
      await saveProcessLog(formData); 
      alert("저장되었습니다.");
      // Reset contextual fields
      setFormData(prev => ({ 
        ...prev, 
        washingTemp: '',
        markPosition1: '',
        markPosition2: '',
        spacerPosition: '',
        spacerThickness: '',
        gapDistance: ''
      }));
      setActiveTab('view');
    } catch (err) {
      alert("저장에 실패했습니다. 다시 시도해주세요.");
    } finally {
      setIsLoading(false);
    }
  };

  // --- Render Helpers for Standard Table ---
  const Th = ({ children, rowSpan, colSpan, className = "" }: { children: React.ReactNode; rowSpan?: number; colSpan?: number; className?: string }) => (
    <th className={`border border-slate-400 bg-slate-200 p-1 text-center text-xs font-bold ${className}`} rowSpan={rowSpan} colSpan={colSpan}>
      {children}
    </th>
  );
  
  const Td = ({ children, rowSpan, colSpan, className = "" }: { children: React.ReactNode; rowSpan?: number; colSpan?: number; className?: string }) => (
    <td className={`border border-slate-400 p-1 text-center text-xs ${className}`} rowSpan={rowSpan} colSpan={colSpan}>
      {children}
    </td>
  );

  // --- Header Cell Helper for Data Table ---
  const HeaderCell = ({ children, rowSpan, colSpan, className = "" }: { children: React.ReactNode; rowSpan?: number; colSpan?: number; className?: string }) => (
    <th 
      className={`px-2 py-2 border border-slate-300 bg-slate-100 font-bold text-center text-xs text-slate-700 whitespace-nowrap ${className}`}
      rowSpan={rowSpan}
      colSpan={colSpan}
    >
      {children}
    </th>
  );

  // Helper to render cell value safely (handling 0 as valid value)
  const renderValue = (val: string | number | undefined | null) => {
      if (val === undefined || val === null || val === '') return '-';
      return val;
  }

  return (
    <div className="flex flex-col h-full bg-slate-100">
      <header className="relative flex justify-center items-center p-4 bg-white border-b shadow-sm sticky top-0 z-10">
        <BackButton onClick={onBack} />
        <h1 className="text-xl font-bold text-blue-800">공정관리</h1>
      </header>

      {/* Tabs */}
      <div className="flex bg-white border-b">
        <button
          onClick={() => setActiveTab('view')}
          className={`flex-1 py-4 text-center font-bold text-lg transition-colors ${
            activeTab === 'view' ? 'text-blue-600 border-b-4 border-blue-600 bg-blue-50' : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          조회 (List)
        </button>
        <button
          onClick={() => setActiveTab('write')}
          className={`flex-1 py-4 text-center font-bold text-lg transition-colors ${
            activeTab === 'write' ? 'text-blue-600 border-b-4 border-blue-600 bg-blue-50' : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          작성 (Write)
        </button>
      </div>

      <main className="flex-grow overflow-hidden flex flex-col">
        {isLoading && (
          <div className="flex justify-center py-8">
            <LoadingSpinner large />
          </div>
        )}

        {/* VIEW MODE - Standards Table + Data Table */}
        {!isLoading && activeTab === 'view' && (
          <div className="flex-grow overflow-auto p-4 space-y-6">
            
            {/* 1. 공정관리 기준표 (Standards Table) */}
            <div className="bg-white rounded-lg shadow border border-slate-300 overflow-x-auto">
                <div className="p-2 bg-blue-50 border-b border-slate-300 font-bold text-center text-blue-800">
                    복층유리 공정관리 기준
                </div>
                <table className="w-full border-collapse min-w-[600px]">
                    <thead>
                        <tr>
                            <Th>공정명</Th>
                            <Th>관리항목</Th>
                            <Th className="w-1/3">관리기준</Th>
                            <Th>관리방법</Th>
                            <Th>관리주기</Th>
                            <Th>관리기록</Th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* 세척 - 세척수 교체 */}
                        <tr>
                            <Td rowSpan={2}>세척</Td>
                            <Td>세척수 교체</Td>
                            <Td className="text-left px-2">매주 세척수를 교체해야 한다.</Td>
                            <Td>세척수 교체</Td>
                            <Td>매주</Td>
                            <Td rowSpan={9}>공정 관리<br/>기록부</Td>
                        </tr>
                        {/* 세척 - 세척수 온도 */}
                        <tr>
                            <Td>세척수 온도</Td>
                            <Td className="text-left px-2">40 ± 10℃</Td>
                            <Td>온도계</Td>
                            <Td rowSpan={8}>매일</Td>
                        </tr>
                        {/* 마크표시 */}
                        <tr>
                            <Td>마크표시</Td>
                            <Td>마크위치</Td>
                            <Td className="text-left px-2">모서리의 각 변에서 35±5mm에 위치 하여야 한다.</Td>
                            <Td>강제줄자</Td>
                        </tr>
                        {/* 건조제 봉입 */}
                        <tr>
                            <Td>건조제 봉입</Td>
                            <Td>봉입량</Td>
                            <Td className="text-left px-2">1000mm이상은 2/3이상 봉입한다.<br/>1000mm미만은 1/2이상 봉입한다.</Td>
                            <Td>육안</Td>
                        </tr>
                        {/* 스페이서 조립 */}
                        <tr>
                            <Td>스페이서 조립</Td>
                            <Td>조립방법</Td>
                            <Td className="text-left px-2">이물질이 묻지 않도록 작업하며, 스페이서가 완전히 조립되어야 한다.</Td>
                            <Td>육안</Td>
                        </tr>
                        {/* 판 조립 - 스페이서 위치 (J) */}
                        <tr>
                            <Td rowSpan={3} className="text-red-600 font-bold">판 조립<br/>[★주요공정]</Td>
                            <Td>스페이서 위치</Td>
                            <Td className="text-left px-2">6±1mm안쪽에 위치하여야 한다.</Td>
                            <Td>버니어<br/>캘리퍼스</Td>
                        </tr>
                        {/* 판 조립 - 스페이서 두께 (K) - ADDED explicitly to standards table */}
                        <tr>
                            <Td>스페이서 두께</Td>
                            <Td className="text-left px-2">작업 지시서 규격 확인</Td>
                            <Td>버니어<br/>캘리퍼스</Td>
                        </tr>
                        {/* 판 조립 - 판 간격 (L) */}
                        <tr>
                            <Td>판 간격</Td>
                            <Td className="text-left px-2">스페이서 두께 ( ) ± 0.5mm</Td>
                            <Td>버니어<br/>캘리퍼스</Td>
                        </tr>
                        {/* 봉착 (M) */}
                        <tr>
                            <Td>봉착</Td>
                            <Td>봉착상태</Td>
                            <Td className="text-left px-2">봉착면이 깨끗하고, 끊김이 없이 봉착되어야 한다.</Td>
                            <Td>육안</Td>
                        </tr>
                    </tbody>
                </table>
            </div>

            {/* 2. 데이터 조회 테이블 (Data List) */}
            {error && <div className="text-red-500 text-center mb-4">{error}</div>}
            
            {logs.length === 0 ? (
              <p className="text-center text-slate-500 py-10 bg-white rounded-lg border border-dashed border-slate-300">
                기록된 데이터가 없습니다.
              </p>
            ) : (
              <div className="bg-white rounded-lg shadow overflow-x-auto border border-slate-200">
                <div className="p-2 bg-slate-50 border-b border-slate-200 font-bold text-slate-700">
                    작업 기록
                </div>
                <table className="min-w-max w-full text-sm text-left border-collapse">
                  <thead>
                    {/* Row 1: Top Level Categories */}
                    <tr className="bg-slate-100">
                        <HeaderCell rowSpan={3} className="sticky left-0 bg-slate-100 z-20 border-r border-slate-300">일자</HeaderCell>
                        <HeaderCell rowSpan={3}>주기</HeaderCell>
                        <HeaderCell>세척</HeaderCell>
                        <HeaderCell>건조제봉입</HeaderCell>
                        <HeaderCell colSpan={2}>마크부착</HeaderCell>
                        <HeaderCell>스페이서<br/>조립</HeaderCell>
                        <HeaderCell colSpan={3} className="text-red-600">판조립 [★주요공정]</HeaderCell>
                        <HeaderCell>봉착</HeaderCell>
                        <HeaderCell rowSpan={3}>관리자</HeaderCell>
                    </tr>
                    {/* Row 2: Mid Level Categories */}
                    <tr className="bg-slate-100">
                        {/* 일자, 주기 spanned */}
                        <HeaderCell rowSpan={2}>세척수<br/>온도</HeaderCell>
                        <HeaderCell rowSpan={2}>봉입량</HeaderCell>
                        <HeaderCell colSpan={2}>마크위치<br/>(mm)</HeaderCell>
                        <HeaderCell rowSpan={2}>조립방법</HeaderCell>
                        <HeaderCell rowSpan={2}>스페이서<br/>위치</HeaderCell>
                        <HeaderCell colSpan={2}>규격 및 간격</HeaderCell>
                        <HeaderCell rowSpan={2}>봉착상태</HeaderCell>
                        {/* 관리자 spanned */}
                    </tr>
                    {/* Row 3: Detailed Categories */}
                    <tr className="bg-slate-100">
                        {/* ... spanned ... */}
                        <HeaderCell>위치1</HeaderCell>
                        <HeaderCell>위치2</HeaderCell>
                        {/* ... spanned ... */}
                        <HeaderCell>스페이서<br/>두께</HeaderCell>
                        <HeaderCell>판간격</HeaderCell>
                        {/* ... spanned ... */}
                    </tr>
                  </thead>
                  <tbody>
                    {logs.map((log, index) => (
                      <tr key={index} className="bg-white border-b hover:bg-slate-50">
                        <td className="px-4 py-3 font-medium text-slate-900 sticky left-0 bg-white border-r border-slate-200 whitespace-nowrap text-center">
                          {log.year}-{log.month}-{log.day}
                        </td>
                        <td className="px-3 py-3 border-r border-slate-200 text-center">{log.shift}</td>
                        <td className="px-3 py-3 border-r border-slate-200 text-center">{renderValue(log.washingTemp)}</td>
                        <td className={`px-3 py-3 border-r border-slate-200 text-center font-bold ${log.fillingAmount === '부적합' ? 'text-red-600' : 'text-green-600'}`}>
                          {log.fillingAmount}
                        </td>
                        <td className="px-3 py-3 border-r border-slate-200 text-center">{renderValue(log.markPosition1)}</td>
                        <td className="px-3 py-3 border-r border-slate-200 text-center">{renderValue(log.markPosition2)}</td>
                        <td className={`px-3 py-3 border-r border-slate-200 text-center font-bold ${log.spacerMethod === '부적합' ? 'text-red-600' : 'text-green-600'}`}>
                          {log.spacerMethod}
                        </td>
                        <td className="px-3 py-3 border-r border-slate-200 text-center">{renderValue(log.spacerPosition)}</td>
                        {/* K: Spacer Thickness - Style Reset to normal */}
                        <td className="px-3 py-3 border-r border-slate-200 text-center">
                            {renderValue(log.spacerThickness)}
                        </td>
                        {/* L: Gap Distance - Style Reset to normal */}
                        <td className="px-3 py-3 border-r border-slate-200 text-center">
                            {renderValue(log.gapDistance)}
                        </td>
                        <td className={`px-3 py-3 border-r border-slate-200 text-center font-bold ${log.sealingStatus === '부적합' ? 'text-red-600' : 'text-green-600'}`}>
                          {log.sealingStatus}
                        </td>
                        <td className="px-4 py-3 text-center border-l border-slate-200">{log.manager}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* WRITE MODE - Simple Grid Form */}
        {!isLoading && activeTab === 'write' && (
          <div className="flex-grow overflow-y-auto p-4">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4">
                    
                    {/* Row 1 */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">날짜</label>
                        <input
                            type="date"
                            value={dateInput}
                            onChange={handleDateChange}
                            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">주기</label>
                        <select
                            name="shift"
                            value={formData.shift}
                            onChange={handleInputChange}
                            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 bg-white"
                        >
                            <option value="오전">오전</option>
                            <option value="오후">오후</option>
                        </select>
                    </div>

                    {/* Row 2 */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">세척수 온도</label>
                        <input
                            type="text"
                            name="washingTemp"
                            value={formData.washingTemp}
                            onChange={handleInputChange}
                            placeholder="예: 45"
                            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">봉입량</label>
                        <select
                            name="fillingAmount"
                            value={formData.fillingAmount}
                            onChange={handleInputChange}
                            className={`w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 ${formData.fillingAmount === '부적합' ? 'text-red-600 font-bold' : 'text-green-700'}`}
                        >
                            <option value="적합">적합</option>
                            <option value="부적합">부적합</option>
                        </select>
                    </div>

                    {/* Row 3 */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">마크위치 1</label>
                        <input
                            type="text"
                            name="markPosition1"
                            value={formData.markPosition1}
                            onChange={handleInputChange}
                            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">마크위치 2</label>
                        <input
                            type="text"
                            name="markPosition2"
                            value={formData.markPosition2}
                            onChange={handleInputChange}
                            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Row 4 */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">스페이서 조립방법</label>
                        <select
                            name="spacerMethod"
                            value={formData.spacerMethod}
                            onChange={handleInputChange}
                            className={`w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 ${formData.spacerMethod === '부적합' ? 'text-red-600 font-bold' : 'text-green-700'}`}
                        >
                            <option value="적합">적합</option>
                            <option value="부적합">부적합</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">스페이서 위치</label>
                        <input
                            type="text"
                            name="spacerPosition"
                            value={formData.spacerPosition}
                            onChange={handleInputChange}
                            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Row 5 */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">스페이서 두께</label>
                        <input
                            type="text"
                            name="spacerThickness"
                            value={formData.spacerThickness}
                            onChange={handleInputChange}
                            placeholder="예: 12"
                            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">판간격</label>
                        <input
                            type="text"
                            name="gapDistance"
                            value={formData.gapDistance}
                            onChange={handleInputChange}
                            placeholder="예: 12.5"
                            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Row 6 */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">봉착상태</label>
                        <select
                            name="sealingStatus"
                            value={formData.sealingStatus}
                            onChange={handleInputChange}
                            className={`w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 ${formData.sealingStatus === '부적합' ? 'text-red-600 font-bold' : 'text-green-700'}`}
                        >
                            <option value="적합">적합</option>
                            <option value="부적합">부적합</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">관리자</label>
                        <input
                            type="text"
                            name="manager"
                            value={formData.manager}
                            onChange={handleInputChange}
                            placeholder="이름 입력"
                            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                </div>

                <button
                type="submit"
                className="w-full bg-blue-600 text-white font-bold py-4 rounded-lg hover:bg-blue-700 transition-colors shadow-lg mt-8"
                >
                저장하기
                </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
};

export default ProcessManagementScreen;
