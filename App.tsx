
import React, { useState, useCallback } from 'react';
import LoginScreen from './components/LoginScreen';
import MainMenuScreen from './components/MainMenuScreen';
import IncomingInspectionScreen from './components/IncomingInspectionScreen';
import IntermediateInspectionScreen from './components/IntermediateInspectionScreen';
import ProductInspectionScreen from './components/ProductInspectionScreen';
import ProcessManagementScreen from './components/ProcessManagementScreen';
import ReportScreen from './components/ReportScreen';
import SheetViewerScreen from './components/SheetViewerScreen';
import { Page, ReportType } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [userRole, setUserRole] = useState<string>('GENERAL');
  const [page, setPage] = useState<Page>('login');
  const [history, setHistory] = useState<Page[]>(['login']);
  const [currentReport, setCurrentReport] = useState<ReportType | null>(null);

  const navigateTo = useCallback((newPage: Page) => {
    setHistory(prev => [...prev, newPage]);
    setPage(newPage);
  }, []);

  const handleBack = useCallback(() => {
    if (history.length > 1) {
      const newHistory = [...history];
      newHistory.pop();
      setHistory(newHistory);
      setPage(newHistory[newHistory.length - 1]);
    }
  }, [history]);

  const handleLoginSuccess = (role: string) => {
    setIsAuthenticated(true);
    setUserRole(role);
    navigateTo('mainMenu');
  };
  
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole('GENERAL');
    setPage('login');
    setHistory(['login']);
    setCurrentReport(null);
  }

  const selectMenu = (menu: 'incoming' | 'process' | 'intermediate' | 'product' | 'log' | 'viewSheet') => {
    if (menu === 'incoming') {
      navigateTo('incomingInspection');
    } else if (menu === 'process') {
      navigateTo('process');
    } else if (menu === 'intermediate') {
      navigateTo('intermediateInspection');
    } else if (menu === 'product') {
      navigateTo('productInspection');
    } else if (menu === 'viewSheet') {
      navigateTo('sheetViewer');
    } else if (menu === 'log') {
       alert('생산일지 기능은 준비 중입니다.');
    } else {
      alert(`${menu} menu is not yet implemented.`);
    }
  };

  const selectReport = (report: ReportType) => {
    setCurrentReport(report);
    navigateTo('report');
  };

  const renderContent = () => {
    // return <LoginScreen onLoginSuccess={handleLoginSuccess} />; // 기존 코드 주석
      return <div className="p-10 text-black">테스트 화면입니다. 이게 보이나요?</div>;
    };

    switch (page) {
      case 'mainMenu':
        return <MainMenuScreen onSelectMenu={selectMenu} onLogout={handleLogout} userRole={userRole} />;
      case 'incomingInspection':
        return <IncomingInspectionScreen onSelectReport={selectReport} onBack={handleBack} userRole={userRole} />;
      case 'intermediateInspection':
        return <IntermediateInspectionScreen onSelectReport={selectReport} onBack={handleBack} userRole={userRole} />;
      case 'productInspection':
        return <ProductInspectionScreen onSelectReport={selectReport} onBack={handleBack} userRole={userRole} />;
      case 'process':
        return <ProcessManagementScreen onBack={handleBack} />;
      case 'report':
        if (currentReport) {
          return <ReportScreen reportType={currentReport} onBack={handleBack} />;
        }
        // Fallback if no report is selected
        handleBack(); 
        return null;
      case 'sheetViewer':
        return <SheetViewerScreen onBack={handleBack} />;
      default:
        return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
    }
  };

  return (
    <div className="min-h-screen font-sans">
      <div className="max-w-4xl mx-auto bg-slate-100 shadow-lg h-screen flex flex-col">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
