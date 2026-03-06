import React, { useState } from 'react';
import { ReportForm } from './components/ReportForm';
import { ReportPreview } from './components/ReportPreview';
import { ReportData, INITIAL_DATA } from './types';
import { Siren } from 'lucide-react';

export default function App() {
  const [reportData, setReportData] = useState<ReportData>(INITIAL_DATA);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-900">
      {/* Navbar - Hidden on print */}
      <nav className="bg-black text-white p-4 shadow-md print:hidden sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white text-black p-2 rounded-full">
              <Siren size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Butt Hurt Report Generator</h1>
              <p className="text-xs text-gray-400">Department of Public Feelings</p>
            </div>
          </div>
          <div className="text-xs text-gray-400 hidden sm:block">
            Official Use Only (Satire)
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 print:p-0 print:m-0 print:max-w-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 print:block">
          
          {/* Form Column - Hidden on print */}
          <div className="lg:col-span-5 print:hidden space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
              <strong>Instructions:</strong> Fill out the form below to generate an official report for any public official exhibiting signs of extreme sensitivity, ego bruising, or inability to handle constitutional rights.
            </div>
            <ReportForm 
              data={reportData} 
              onChange={setReportData} 
              onPrint={handlePrint}
            />
          </div>

          {/* Preview Column - Full width on print */}
          <div className="lg:col-span-7 print:w-full">
            <div className="sticky top-24 print:static">
              <div className="bg-gray-800 text-white text-xs uppercase font-bold py-2 px-4 rounded-t-lg flex justify-between items-center print:hidden">
                <span>Live Preview</span>
                <span className="text-gray-400">A4 / Letter Size</span>
              </div>
              <div className="bg-gray-200 p-4 sm:p-8 rounded-b-lg shadow-inner overflow-auto print:p-0 print:bg-white print:shadow-none print:rounded-none">
                <div className="transform scale-[0.6] sm:scale-[0.7] md:scale-[0.8] lg:scale-[0.85] xl:scale-100 origin-top-left print:transform-none print:scale-100">
                  <ReportPreview data={reportData} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer - Hidden on print */}
      <footer className="bg-white border-t border-gray-200 mt-12 py-8 print:hidden">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Department of Public Feelings. All rights reserved.</p>
          <p className="mt-2 text-xs">This is a parody tool. Please use responsibly and legally.</p>
        </div>
      </footer>
    </div>
  );
}
