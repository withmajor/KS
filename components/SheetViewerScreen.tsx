
import React from 'react';
import BackButton from './BackButton';
import { GOOGLE_SHEET_EMBED_URL } from '../config';

interface SheetViewerScreenProps {
  onBack: () => void;
}

const SheetViewerScreen: React.FC<SheetViewerScreenProps> = ({ onBack }) => {
  const isConfigured = !GOOGLE_SHEET_EMBED_URL.includes('YOUR_SHEET_ID_HERE');

  return (
    <div className="flex flex-col h-full bg-slate-100">
      <header className="relative flex justify-center items-center p-4 bg-white border-b sticky top-0 z-10">
        <BackButton onClick={onBack} />
        <h1 className="text-xl font-bold text-blue-800">성적서</h1>
      </header>
      <main className="flex-grow bg-white">
        {isConfigured ? (
          <iframe
            src={GOOGLE_SHEET_EMBED_URL}
            className="w-full h-full border-none"
            title="Inspection Report Sheet"
          ></iframe>
        ) : (
          <div className="flex items-center justify-center h-full p-8 text-center">
            <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-md shadow-md" role="alert">
              <p className="font-bold">Configuration Needed</p>
              <p>Please update the <code>config.ts</code> file with your Google Sheet ID to display the report.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default SheetViewerScreen;
