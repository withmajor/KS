
import React from 'react';

interface MainMenuScreenProps {
  onSelectMenu: (menu: 'incoming' | 'process' | 'intermediate' | 'product' | 'log' | 'viewSheet') => void;
  onLogout: () => void;
  userRole: string; // This is actually productType (e.g., '복층유리', '창세트')
}

// Icons
const IncomingIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10 mr-4 flex-shrink-0">
    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
  </svg>
);

const ProcessIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10 mr-4 flex-shrink-0">
    <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
  </svg>
);

const IntermediateIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10 mr-4 flex-shrink-0">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const ProductIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10 mr-4 flex-shrink-0">
    <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
  </svg>
);

const LogIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10 mr-4 flex-shrink-0">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
  </svg>
);

const MenuItem: React.FC<{ title: string; onClick: () => void; icon: React.ReactNode; className?: string }> = ({ title, onClick, icon, className = '' }) => (
  <button
    onClick={onClick}
    className={`bg-white text-blue-800 font-bold text-3xl p-6 rounded-lg shadow-md hover:shadow-xl hover:bg-blue-50 transition-all duration-300 flex items-center justify-center w-full h-full ${className}`}
  >
    {icon}
    <span>{title}</span>
  </button>
);

const MainMenuScreen: React.FC<MainMenuScreenProps> = ({ onSelectMenu, onLogout, userRole }) => {
  // Determine if this is a "Window Set" (창호/창세트) account
  const isWindowAccount = userRole.includes('창호') || userRole.includes('window') || userRole.includes('창세트');
  
  // Header Color
  const headerColor = isWindowAccount ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800';
  const buttonTextColor = isWindowAccount ? 'text-green-800' : 'text-blue-800';
  const buttonHoverColor = isWindowAccount ? 'hover:bg-green-50' : 'hover:bg-blue-50';

  return (
    <div className="flex flex-col h-full bg-slate-100 p-4">
      <header className="flex justify-between items-center p-4 mb-4">
        <div>
           <h1 className={`text-2xl font-bold ${buttonTextColor}`}>메인 메뉴</h1>
           <span className={`text-xs px-2 py-1 rounded ${headerColor}`}>
             {userRole || '일반 사용자'}
           </span>
        </div>
        <button onClick={onLogout} className="text-sm text-slate-500 hover:text-blue-600">로그아웃</button>
      </header>
      
      <main className="flex-grow p-4 max-w-lg mx-auto w-full">
        {/* Render Menu based on Role */}
        {isWindowAccount ? (
            // Window Set Menu (1x5 Grid)
            <div className="grid grid-cols-1 grid-rows-5 gap-4 h-full">
                <MenuItem 
                    title="인수검사" 
                    onClick={() => onSelectMenu('incoming')} 
                    icon={<IncomingIcon />} 
                    className={`${buttonTextColor} ${buttonHoverColor}`}
                />
                 <MenuItem 
                    title="공정관리" 
                    onClick={() => onSelectMenu('process')} 
                    icon={<ProcessIcon />} 
                    className={`${buttonTextColor} ${buttonHoverColor}`}
                />
                 <MenuItem 
                    title="중간검사" 
                    onClick={() => onSelectMenu('intermediate')} 
                    icon={<IntermediateIcon />} 
                    className={`${buttonTextColor} ${buttonHoverColor}`}
                />
                 <MenuItem 
                    title="제품검사" 
                    onClick={() => onSelectMenu('product')} 
                    icon={<ProductIcon />} 
                    className={`${buttonTextColor} ${buttonHoverColor}`}
                />
                 <MenuItem 
                    title="생산일지" 
                    onClick={() => onSelectMenu('log')} 
                    icon={<LogIcon />} 
                    className={`${buttonTextColor} ${buttonHoverColor}`}
                />
            </div>
        ) : (
            // Default Glass Menu (복층유리) (1x5 Grid)
            <div className="grid grid-cols-1 grid-rows-5 gap-4 h-full">
                <MenuItem 
                    title="인수검사" 
                    onClick={() => onSelectMenu('incoming')} 
                    icon={<IncomingIcon />} 
                />
                <MenuItem 
                    title="공정관리" 
                    onClick={() => onSelectMenu('process')} 
                    icon={<ProcessIcon />} 
                />
                <MenuItem 
                    title="중간검사" 
                    onClick={() => onSelectMenu('intermediate')} 
                    icon={<IntermediateIcon />} 
                />
                <MenuItem 
                    title="제품검사" 
                    onClick={() => onSelectMenu('product')} 
                    icon={<ProductIcon />} 
                />
                <MenuItem 
                    title="생산일지" 
                    onClick={() => onSelectMenu('log')} 
                    icon={<LogIcon />} 
                />
            </div>
        )}
      </main>
    </div>
  );
};

export default MainMenuScreen;
