
import React from 'react';
import { ReportType, reportTypes } from '../types';
import BackButton from './BackButton';

interface IntermediateInspectionScreenProps {
  onSelectReport: (report: ReportType) => void;
  onBack: () => void;
  userRole: string;
}

const glassItems: ReportType[] = [
  reportTypes.A_TYPE_U1,
  reportTypes.A_TYPE_U2,
  reportTypes.B_TYPE_U3_1,
  reportTypes.B_TYPE_U3_2,
];

// Display labels for window items (value sent is full ReportType string)
const windowItems = [
  { label: '창틀', value: reportTypes.WIN_INTER_WIN_FRAME },
  { label: '창짝', value: reportTypes.WIN_INTER_WIN_SASH },
  { label: '문틀', value: reportTypes.WIN_INTER_DOOR_FRAME },
  { label: '문짝', value: reportTypes.WIN_INTER_DOOR_SASH },
];

const IntermediateInspectionScreen: React.FC<IntermediateInspectionScreenProps> = ({ onSelectReport, onBack, userRole }) => {
  const isWindowAccount = userRole.includes('창호') || userRole.includes('window') || userRole.includes('창세트');

  return (
    <div className="flex flex-col h-full bg-slate-100 p-4">
      <header className="relative flex justify-center items-center p-4 mb-4">
        <BackButton onClick={onBack} />
        <h1 className="text-2xl font-bold text-blue-800">중간검사 항목</h1>
      </header>
      <main className="flex-grow grid grid-cols-1 grid-rows-4 gap-4 p-2">
        {isWindowAccount ? (
            // Window Items
            windowItems.map(item => (
                <button
                    key={item.value}
                    onClick={() => onSelectReport(item.value)}
                    className="bg-white text-blue-700 font-bold text-2xl p-4 rounded-lg shadow-md hover:shadow-xl hover:bg-blue-50 transition-all duration-200 flex items-center justify-center text-center w-full h-full"
                >
                    {item.label}
                </button>
            ))
        ) : (
            // Glass Items
            glassItems.map(item => (
            <button
                key={item}
                onClick={() => onSelectReport(item)}
                className="bg-white text-blue-700 font-bold text-2xl p-4 rounded-lg shadow-md hover:shadow-xl hover:bg-blue-50 transition-all duration-200 flex items-center justify-center text-center w-full h-full"
            >
                {item}
            </button>
            ))
        )}
      </main>
    </div>
  );
};

export default IntermediateInspectionScreen;
