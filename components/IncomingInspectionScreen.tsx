
import React from 'react';
import { ReportType, reportTypes } from '../types';
import BackButton from './BackButton';

interface IncomingInspectionScreenProps {
  onSelectReport: (report: ReportType) => void;
  onBack: () => void;
  userRole: string;
}

const glassItems: ReportType[] = [
  reportTypes.FLOAT_GLASS,
  reportTypes.HEAT_ABSORBING_GLASS,
  reportTypes.PATTERNED_GLASS,
  reportTypes.LOW_E_GLASS,
  reportTypes.SPACER,
  reportTypes.DESICCANT,
  reportTypes.BUTYL_SEALANT,
  reportTypes.SECONDARY_SEALANT,
];

const windowItems: ReportType[] = [
  reportTypes.WIN_IN_PROFILE,
  reportTypes.WIN_IN_ROLLER,
  reportTypes.WIN_IN_CRESCENT,
  reportTypes.WIN_IN_SCREW,
  reportTypes.WIN_IN_ACCESSORY,
];

const IncomingInspectionScreen: React.FC<IncomingInspectionScreenProps> = ({ onSelectReport, onBack, userRole }) => {
  const isWindowAccount = userRole.includes('창호') || userRole.includes('window') || userRole.includes('창세트');
  const items = isWindowAccount ? windowItems : glassItems;
  const gridClass = isWindowAccount ? "grid-cols-1 grid-rows-5" : "grid-cols-4";
  const buttonHeightClass = isWindowAccount ? "h-full text-2xl" : "";

  return (
    <div className="flex flex-col h-full bg-slate-100 p-4">
      <header className="relative flex justify-center items-center p-4 mb-4">
        <BackButton onClick={onBack} />
        <h1 className="text-2xl font-bold text-blue-800">인수검사 항목</h1>
      </header>
      <main className={`flex-grow grid ${gridClass} gap-4 p-4`}>
        {items.map(item => (
          <button
            key={item}
            onClick={() => onSelectReport(item)}
            className={`bg-white text-blue-700 font-semibold p-4 rounded-lg shadow-md hover:shadow-lg hover:bg-blue-50 transition-all duration-200 flex items-center justify-center text-center ${buttonHeightClass}`}
          >
            {item}
          </button>
        ))}
      </main>
    </div>
  );
};

export default IncomingInspectionScreen;
