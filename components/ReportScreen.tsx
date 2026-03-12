
import React, { useState, useCallback, useEffect } from 'react';
import { ReportType, ReportSection, reportTypes, InspectionLog } from '../types';
import { generateReportTemplate } from '../services/geminiService';
import { updateReportDate, getDatesWithData, saveInspectionLog } from '../services/reportService';
import { getReportEmbedUrl, getReportPdfUrl } from '../config';
import { 
  saveLocalSupplierReport, 
  getLocalSupplierReports, 
  deleteLocalSupplierReport,
  SupplierReport 
} from '../services/localDbService';
import BackButton from './BackButton';
import LoadingSpinner from './LoadingSpinner';
import DeploymentError from './DeploymentError';
import DataSheetError from './DataSheetError';
import CalendarView from './CalendarView';

interface ReportScreenProps {
  reportType: ReportType;
  onBack: () => void;
}

type ViewMode = 'calendar' | 'sheet' | 'write' | 'supplierManagement';

const ReportScreen: React.FC<ReportScreenProps> = ({ reportType, onBack }) => {
  const [reportData, setReportData] = useState<ReportSection[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<{ message: string; type: 'fetch' | 'generic' | 'sheet'; sheetName?: string; } | null>(null);
  
  // View Modes
  const [viewMode, setViewMode] = useState<ViewMode>('calendar');
  
  // States for Sheet-based reports
  const [noDataFound, setNoDataFound] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<string>('');
  
  // States for Calendar
  const [datesWithData, setDatesWithData] = useState<string[]>([]);
  const [isLoadingDates, setIsLoadingDates] = useState<boolean>(true);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Local Supplier Reports State
  const [localReports, setLocalReports] = useState<SupplierReport[]>([]);
  const [isAddingSupplier, setIsAddingSupplier] = useState(false);
  const [isManagementMode, setIsManagementMode] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  // Unified Form State
  const [formData, setFormData] = useState<Record<string, string>>({
      date: new Date().toISOString().split('T')[0]
  });
  const [photoData, setPhotoData] = useState<string | null>(null);

  // Determine report category
  const isIntermediate = 
    reportType === reportTypes.A_TYPE_U1 ||
    reportType === reportTypes.A_TYPE_U2 ||
    reportType === reportTypes.B_TYPE_U3_1 ||
    reportType === reportTypes.B_TYPE_U3_2 ||
    reportType.includes('중간-');

  const isProduct = 
    reportType === reportTypes.PROD_A_TYPE_U1 ||
    reportType === reportTypes.PROD_A_TYPE_U2 ||
    reportType === reportTypes.PROD_B_TYPE_U3_1 ||
    reportType === reportTypes.PROD_B_TYPE_U3_2 ||
    reportType.includes('제품-');
    
  const isIncoming = !isIntermediate && !isProduct;

  const isSheetBasedReport = true; 

  useEffect(() => {
    if (isSheetBasedReport && viewMode === 'calendar') {
      setIsLoadingDates(true);
      setError(null);
      getDatesWithData(reportType)
        .then(dates => {
          setDatesWithData(dates);
          if (dates.length > 0) {
            const sortedDates = [...dates].sort().reverse();
            const mostRecentDateStr = sortedDates[0];
            
            if (mostRecentDateStr) {
                const parts = mostRecentDateStr.split('-');
                if (parts.length === 3) {
                    const year = parseInt(parts[0], 10);
                    const month = parseInt(parts[1], 10) - 1; 
                    setCurrentMonth(new Date(year, month, 1));
                }
            }
          }
        })
        .catch(err => {
            const errorMessage = err instanceof Error ? err.message : '알 수 없는 오류';
             if (errorMessage.includes('Failed to fetch')) {
                setError({
                    message: 'Apps Script 서버 연결에 실패했습니다. 아래 안내에 따라 배포 설정을 확인해주세요.',
                    type: 'fetch'
                });
            } else {
                 setError({ message: `날짜 목록을 불러오지 못했습니다: ${errorMessage}`, type: 'generic' });
            }
        })
        .finally(() => {
          setIsLoadingDates(false);
        });
    }
  }, [reportType, isSheetBasedReport, viewMode]);


  useEffect(() => {
    if (viewMode === 'supplierManagement') {
      loadLocalReports();
    }
  }, [viewMode, reportType]);

  const loadLocalReports = async () => {
    try {
      const reports = await getLocalSupplierReports(reportType);
      setLocalReports(reports);
    } catch (err) {
      console.error('Failed to load local reports:', err);
    }
  };

  const fetchReport = useCallback(async (date: string) => {
    setIsLoading(true);
    setError(null);
    setNoDataFound(false);
    setSelectedDate(date);

    if (!isSheetBasedReport) {
      try {
        const data = await generateReportTemplate(reportType, date);
        setReportData(data);
      } catch (err) {
        setError({ message: '성적서 양식을 불러오지 못했습니다. 다시 시도해주세요.', type: 'generic' });
        console.error(err);
      } finally {
        setIsLoading(false);
      }
      return;
    }

    try {
        const result = await updateReportDate(reportType, date);
        
        if (result.success) {
            setViewMode('sheet');
        } else {
            setNoDataFound(true);
        }
    } catch (err) {
        const errorMessage = err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.';
        if (errorMessage.includes('Failed to fetch')) {
            setError({ message: 'Apps Script 서버 연결에 실패했습니다.', type: 'fetch' });
        } else if (errorMessage.includes("sheet") && errorMessage.includes("not found")) {
            const match = errorMessage.match(/'([^']+)'/);
            const sheetName = match ? match[1] : 'unknown';
            setError({ message: `Google Sheet에서 '${sheetName}' 시트를 찾을 수 없습니다.`, type: 'sheet', sheetName });
        } else {
             setError({ message: `데이터를 불러오지 못했습니다: ${errorMessage}`, type: 'generic' });
        }
        console.error(err);
    } finally {
        setIsLoading(false);
    }
  }, [reportType, isSheetBasedReport]);
  
  const handleBackToCalendar = () => {
      setViewMode('calendar');
      setError(null);
      setNoDataFound(false);
      setSelectedDate('');
      setFormData({ date: new Date().toISOString().split('T')[0] }); 
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: value }));
  }

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
          const file = e.target.files[0];
          const reader = new FileReader();
          reader.onloadend = () => {
              setPhotoData(reader.result as string);
          };
          reader.readAsDataURL(file);
      }
  };

  const handleSubmitSupplier = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!photoData) {
          alert('사진을 촬영하거나 선택해주세요.');
          return;
      }
      setIsLoading(true);
      try {
          const newReport: SupplierReport = {
            reportType,
            date: formData.date,
            photoData,
            note: formData.note || '',
            timestamp: Date.now()
          };
          await saveLocalSupplierReport(newReport);
          alert('성적서가 로컬에 저장되었습니다.');
          setPhotoData(null);
          setFormData({ date: new Date().toISOString().split('T')[0] });
          setIsAddingSupplier(false);
          loadLocalReports();
      } catch (err) {
          alert('저장에 실패했습니다.');
          console.error(err);
      } finally {
          setIsLoading(false);
      }
  };

  const handleDeleteSupplier = async (id: number) => {
    if (!confirm('정말 이 성적서를 삭제하시겠습니까?')) return;
    try {
      await deleteLocalSupplierReport(id);
      loadLocalReports();
    } catch (err) {
      alert('삭제에 실패했습니다.');
    }
  };

  const handlePdfDownload = (url: string) => {
    // For APK/WebView environments, direct assignment sometimes works better for downloads
    // than creating a link and clicking it, especially if the WebView is configured to handle downloads.
    try {
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('download', `${reportType}_${selectedDate}.pdf`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Fallback for some environments:
      setTimeout(() => {
        if (confirm('다운로드가 시작되지 않았나요? 브라우저에서 직접 열어보시겠습니까?')) {
          window.location.href = url;
        }
      }, 2000);
    } catch (err) {
      window.location.href = url;
    }
  };

  const handleSubmitWrite = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Map dynamic formData to InspectionLog
    const log: InspectionLog = {
      reportType,
      date: formData.date,
      // Incoming
      lotNo: formData.lotNo,
      lotSize: formData.lotSize, // Shared with Product
      length: formData.length,
      width: formData.width,
      thickness: formData.thickness,
      // Intermediate
      productionQuantity: formData.productionQuantity,
      n1_length: formData.n1_length, n1_width: formData.n1_width, n1_thickness: formData.n1_thickness, n1_assemblyThickness: formData.n1_assemblyThickness,
      n2_length: formData.n2_length, n2_width: formData.n2_width, n2_thickness: formData.n2_thickness, n2_assemblyThickness: formData.n2_assemblyThickness,
      n3_length: formData.n3_length, n3_width: formData.n3_width, n3_thickness: formData.n3_thickness, n3_assemblyThickness: formData.n3_assemblyThickness,
    };

    try {
      await saveInspectionLog(log);
      alert('저장되었습니다.');
      // Keep date, clear others
      setFormData({ date: formData.date });
      handleBackToCalendar();
    } catch (err) {
      alert('저장에 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderSheetReportFlow = () => {
    if (isLoading || isLoadingDates) {
      return (
        <div className="flex justify-center items-center h-full">
          <div className="text-center">
            <LoadingSpinner large={true} />
            <p className="mt-2 text-slate-500">
                {isLoadingDates ? '데이터 날짜를 불러오는 중...' : '데이터를 처리하는 중...'}
            </p>
          </div>
        </div>
      );
    }
    
    if (error) {
        const retry = error.type === 'sheet' ? handleBackToCalendar : () => fetchReport(new Date().toISOString().split('T')[0]);
        if (error.type === 'fetch') return <DeploymentError onRetry={retry} />;
        if (error.type === 'sheet' && error.sheetName) return <DataSheetError onRetry={retry} sheetName={error.sheetName} />;
        return (
            <div className="flex flex-col items-center justify-center h-full p-4 md:p-8 text-center bg-red-50">
                <p className="text-red-700">{error.message}</p>
                <button onClick={handleBackToCalendar} className="mt-4 bg-blue-600 text-white font-bold py-2 px-4 rounded-md">
                    달력으로 돌아가기
                </button>
            </div>
        );
    }

    if (noDataFound) {
       return (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center">
            <p className="text-slate-500 text-lg mb-4">선택한 날짜에 대한 데이터가 없습니다.</p>
            <button onClick={handleBackToCalendar} className="bg-blue-600 text-white font-bold py-2 px-4 rounded-md">
                달력으로 돌아가기
            </button>
        </div>
      );
    }
    
    // --- MODE: SHEET (Report View) ---
    if (viewMode === 'sheet') {
      let embedUrl = getReportEmbedUrl(reportType);
      const freshUrl = embedUrl + '&t=' + new Date().getTime();
      const pdfUrl = getReportPdfUrl(reportType);

      return (
        <div className="w-full h-full bg-white relative flex flex-col">
            <div className="bg-blue-50 p-2 text-center text-blue-800 font-bold border-b border-blue-200 flex justify-between items-center px-4">
                <span>{selectedDate} 성적서 조회</span>
                <div className="flex gap-2">
                    <button 
                        onClick={() => handlePdfDownload(pdfUrl)}
                        className="text-sm bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 flex items-center gap-1"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 011.414.586l4 4a1 1 0 01.586 1.414V19a2 2 0 01-2 2z" />
                        </svg>
                        PDF 다운로드
                    </button>
                    <button onClick={handleBackToCalendar} className="text-sm bg-blue-200 px-3 py-1 rounded hover:bg-blue-300">닫기</button>
                </div>
            </div>
            <iframe 
                key={`${reportType}-${selectedDate}-${Date.now()}`} 
                src={freshUrl}
                className="w-full h-full border-none block flex-grow"
                title={`${reportType} Report`}
            />
        </div>
      );
    }

    // --- MODE: SUPPLIER MANAGEMENT (Local DB) ---
    if (viewMode === 'supplierManagement') {
        return (
            <div className="p-4 h-full overflow-y-auto bg-slate-100 relative">
                <div className="max-w-4xl mx-auto">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-slate-800">공급자/공인시험성적서 히스토리</h2>
                        <button 
                            onClick={() => setIsManagementMode(!isManagementMode)}
                            className={`px-4 py-2 rounded-lg font-bold text-white shadow transition-colors ${isManagementMode ? 'bg-blue-600' : 'bg-slate-500 hover:bg-slate-600'}`}
                        >
                            {isManagementMode ? '관리 완료' : '성적서 관리'}
                        </button>
                    </div>

                    {isManagementMode && !isAddingSupplier && (
                        <div className="mb-6 flex justify-end">
                            <button 
                                onClick={() => setIsAddingSupplier(true)}
                                className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg shadow flex items-center gap-2"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                                </svg>
                                새 성적서 등록
                            </button>
                        </div>
                    )}

                    {isAddingSupplier ? (
                        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                            <h3 className="text-lg font-bold text-slate-700 mb-4 border-b pb-2">새 성적서 등록 ({reportType})</h3>
                            <form onSubmit={handleSubmitSupplier} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">날짜</label>
                                    <input
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleInputChange}
                                        className="w-full p-2 border rounded focus:ring-2 focus:ring-green-500"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">사진 촬영 / 파일 선택</label>
                                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:bg-slate-50 transition-colors">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            capture="environment"
                                            onChange={handlePhotoChange}
                                            className="hidden"
                                            id="cameraInput"
                                        />
                                        <label htmlFor="cameraInput" className="cursor-pointer flex flex-col items-center justify-center">
                                            {photoData ? (
                                                <img src={photoData} alt="Preview" className="max-h-64 rounded shadow-sm mb-2" />
                                            ) : (
                                                <div className="flex flex-col items-center text-slate-400">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    </svg>
                                                    <span>여기를 눌러 사진을 찍거나 파일을 선택하세요</span>
                                                </div>
                                            )}
                                        </label>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">비고 (선택사항)</label>
                                    <input
                                        type="text"
                                        name="note"
                                        value={formData.note || ''}
                                        onChange={handleInputChange}
                                        className="w-full p-2 border rounded focus:ring-2 focus:ring-green-500"
                                        placeholder="특이사항 입력"
                                    />
                                </div>

                                <div className="pt-4 flex space-x-3">
                                    <button
                                        type="button"
                                        onClick={() => setIsAddingSupplier(false)}
                                        className="flex-1 bg-slate-300 text-slate-700 font-bold py-3 rounded hover:bg-slate-400"
                                    >
                                        취소
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 bg-green-600 text-white font-bold py-3 rounded hover:bg-green-700"
                                    >
                                        등록하기
                                    </button>
                                </div>
                            </form>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {localReports.length === 0 ? (
                                <div className="col-span-full bg-white rounded-lg shadow p-12 text-center text-slate-400">
                                    등록된 성적서가 없습니다. {isManagementMode ? '새 성적서를 등록해주세요.' : '"성적서 관리" 버튼을 눌러 등록할 수 있습니다.'}
                                </div>
                            ) : (
                                localReports.map((report) => (
                                    <div key={report.id} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col border border-slate-200 hover:border-blue-300 transition-all">
                                        <div 
                                            className="bg-slate-200 flex items-center justify-center overflow-hidden h-64 cursor-zoom-in relative group"
                                            onClick={() => setZoomedImage(report.photoData)}
                                        >
                                            <img 
                                                src={report.photoData} 
                                                alt="Report" 
                                                className="w-full h-full object-cover transition-transform group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                                </svg>
                                            </div>
                                        </div>
                                        <div className="p-4 flex-grow flex flex-col justify-between">
                                            <div>
                                                <div className="flex justify-between items-start mb-3">
                                                    <span className="text-sm font-bold text-blue-700 bg-blue-100 px-3 py-1 rounded-full">{report.date}</span>
                                                    {isManagementMode && (
                                                        <button 
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                report.id && handleDeleteSupplier(report.id);
                                                            }}
                                                            className="text-red-500 hover:text-red-700 p-2 bg-red-50 rounded-full transition-colors"
                                                            title="삭제"
                                                        >
                                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                                            </svg>
                                                        </button>
                                                    )}
                                                </div>
                                                <p className="text-slate-800 font-bold text-lg mb-2">{report.note || '비고 없음'}</p>
                                                <p className="text-xs text-slate-400">등록일: {new Date(report.timestamp).toLocaleString()}</p>
                                            </div>
                                            <div className="mt-4">
                                                <button 
                                                    onClick={() => setZoomedImage(report.photoData)}
                                                    className="w-full bg-slate-100 text-slate-700 font-bold py-2 rounded-lg hover:bg-slate-200 transition-colors text-sm"
                                                >
                                                    크게 보기
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>

                {/* Image Zoom Modal */}
                {zoomedImage && (
                    <div 
                        className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-4 md:p-10"
                        onClick={() => setZoomedImage(null)}
                    >
                        <button 
                            className="absolute top-4 right-4 text-white p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                            onClick={() => setZoomedImage(null)}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <div 
                            className="w-full h-full flex items-center justify-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img 
                                src={zoomedImage} 
                                alt="Zoomed" 
                                className="max-w-full max-h-full object-contain shadow-2xl rounded-sm"
                            />
                        </div>
                        <p className="text-white/60 mt-4 text-sm">화면을 탭하거나 닫기 버튼을 눌러 돌아갑니다</p>
                    </div>
                )}
            </div>
        );
    }

    // --- MODE: WRITE (Input Form) ---
    if (viewMode === 'write') {
        return (
            <div className="p-4 h-full overflow-y-auto bg-slate-100">
                <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-xl font-bold text-slate-800 mb-6 border-b pb-2">검사 데이터 작성 ({reportType})</h2>
                    <form onSubmit={handleSubmitWrite} className="space-y-4">
                        
                        {/* Common: Date */}
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1">검사일자</label>
                            <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleInputChange}
                                className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>

                        {/* PRODUCT INSPECTION FORM */}
                        {isProduct && (
                             <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">로트크기</label>
                                <input
                                    type="text"
                                    name="lotSize"
                                    value={formData.lotSize || ''}
                                    onChange={handleInputChange}
                                    className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                                    placeholder="예: 100"
                                />
                            </div>
                        )}

                        {/* INCOMING INSPECTION FORM */}
                        {isIncoming && (
                            <>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">로트번호</label>
                                    <input
                                        type="text"
                                        name="lotNo"
                                        value={formData.lotNo || ''}
                                        onChange={handleInputChange}
                                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                                        placeholder="Lot No."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">로트크기</label>
                                    <input
                                        type="text"
                                        name="lotSize"
                                        value={formData.lotSize || ''}
                                        onChange={handleInputChange}
                                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                                        placeholder="예: 100"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-1">길이</label>
                                        <input
                                            type="text"
                                            name="length"
                                            value={formData.length || ''}
                                            onChange={handleInputChange}
                                            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                                            placeholder="mm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-1">나비 (너비)</label>
                                        <input
                                            type="text"
                                            name="width"
                                            value={formData.width || ''}
                                            onChange={handleInputChange}
                                            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                                            placeholder="mm"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">두께</label>
                                    <input
                                        type="text"
                                        name="thickness"
                                        value={formData.thickness || ''}
                                        onChange={handleInputChange}
                                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                                        placeholder="mm"
                                    />
                                </div>
                            </>
                        )}

                        {/* INTERMEDIATE INSPECTION FORM */}
                        {isIntermediate && (
                            <>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">생산량</label>
                                    <input
                                        type="text"
                                        name="productionQuantity"
                                        value={formData.productionQuantity || ''}
                                        onChange={handleInputChange}
                                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                                        placeholder="Quantity"
                                    />
                                </div>
                                
                                {/* N1 */}
                                <div className="bg-slate-50 p-3 rounded border border-slate-200 mt-2">
                                    <h3 className="font-bold text-blue-700 mb-2">n1 측정값</h3>
                                    <div className="grid grid-cols-2 gap-3 mb-2">
                                        <input type="text" name="n1_length" placeholder="길이" value={formData.n1_length || ''} onChange={handleInputChange} className="p-2 border rounded" />
                                        <input type="text" name="n1_width" placeholder="나비" value={formData.n1_width || ''} onChange={handleInputChange} className="p-2 border rounded" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <input type="text" name="n1_thickness" placeholder="두께" value={formData.n1_thickness || ''} onChange={handleInputChange} className="p-2 border rounded" />
                                        <input type="text" name="n1_assemblyThickness" placeholder="판조립 치수(두께)" value={formData.n1_assemblyThickness || ''} onChange={handleInputChange} className="p-2 border rounded" />
                                    </div>
                                </div>

                                {/* N2 */}
                                <div className="bg-slate-50 p-3 rounded border border-slate-200 mt-2">
                                    <h3 className="font-bold text-blue-700 mb-2">n2 측정값</h3>
                                    <div className="grid grid-cols-2 gap-3 mb-2">
                                        <input type="text" name="n2_length" placeholder="길이" value={formData.n2_length || ''} onChange={handleInputChange} className="p-2 border rounded" />
                                        <input type="text" name="n2_width" placeholder="나비" value={formData.n2_width || ''} onChange={handleInputChange} className="p-2 border rounded" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <input type="text" name="n2_thickness" placeholder="두께" value={formData.n2_thickness || ''} onChange={handleInputChange} className="p-2 border rounded" />
                                        <input type="text" name="n2_assemblyThickness" placeholder="판조립 치수(두께)" value={formData.n2_assemblyThickness || ''} onChange={handleInputChange} className="p-2 border rounded" />
                                    </div>
                                </div>

                                {/* N3 */}
                                <div className="bg-slate-50 p-3 rounded border border-slate-200 mt-2">
                                    <h3 className="font-bold text-blue-700 mb-2">n3 측정값</h3>
                                    <div className="grid grid-cols-2 gap-3 mb-2">
                                        <input type="text" name="n3_length" placeholder="길이" value={formData.n3_length || ''} onChange={handleInputChange} className="p-2 border rounded" />
                                        <input type="text" name="n3_width" placeholder="나비" value={formData.n3_width || ''} onChange={handleInputChange} className="p-2 border rounded" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <input type="text" name="n3_thickness" placeholder="두께" value={formData.n3_thickness || ''} onChange={handleInputChange} className="p-2 border rounded" />
                                        <input type="text" name="n3_assemblyThickness" placeholder="판조립 치수(두께)" value={formData.n3_assemblyThickness || ''} onChange={handleInputChange} className="p-2 border rounded" />
                                    </div>
                                </div>
                            </>
                        )}

                        <div className="pt-4 flex space-x-3">
                            <button
                                type="button"
                                onClick={handleBackToCalendar}
                                className="flex-1 bg-slate-300 text-slate-700 font-bold py-3 rounded hover:bg-slate-400"
                            >
                                취소
                            </button>
                            <button
                                type="submit"
                                className="flex-1 bg-blue-600 text-white font-bold py-3 rounded hover:bg-blue-700"
                            >
                                저장
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        );
    }
    
    // --- MODE: CALENDAR ---
    return (
        <div className="flex flex-col h-full">
            <div className="flex-grow overflow-auto">
                <CalendarView
                    currentMonth={currentMonth}
                    setCurrentMonth={setCurrentMonth}
                    highlightedDates={datesWithData}
                    onDateSelect={fetchReport}
                />
            </div>
            {/* Bottom Actions Area */}
            <div className="bg-white border-t p-4 flex flex-col gap-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-20">
                <button 
                    onClick={() => setViewMode('write')}
                    className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 shadow flex items-center justify-center gap-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                    작성 (Data Entry)
                </button>
                
                {/* Hide Supplier Button for Intermediate Inspection */}
                {!isIntermediate && (
                    <button 
                        onClick={() => {
                            setIsAddingSupplier(false);
                            setIsManagementMode(false);
                            setViewMode('supplierManagement');
                        }}
                        className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 shadow flex items-center justify-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                        </svg>
                        공급자 / 공인시험성적서
                    </button>
                )}
            </div>
        </div>
    );
  };

  const renderGenericReport = () => {
    // Legacy fallback, currently all are sheet based
    return <div>Generic Report</div>
  };

  return (
    <div className="flex flex-col h-full bg-slate-100">
      <header className="relative flex justify-center items-center p-4 bg-white border-b sticky top-0 z-10">
        <BackButton onClick={viewMode !== 'calendar' ? handleBackToCalendar : onBack} />
        <h1 className="text-xl font-bold text-blue-800 truncate px-12">{reportType}</h1>
      </header>
      
      <main className={`flex-grow h-full relative ${viewMode === 'sheet' || viewMode === 'supplierManagement' ? 'overflow-hidden' : 'overflow-y-auto'}`}>
        {isSheetBasedReport ? renderSheetReportFlow() : renderGenericReport()}
      </main>
    </div>
  );
};

export default ReportScreen;
