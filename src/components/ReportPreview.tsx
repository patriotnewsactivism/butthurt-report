import React from 'react';
import { ReportData } from '../types';
import { AlertTriangle, CheckSquare, Square } from 'lucide-react';

interface ReportPreviewProps {
  data: ReportData;
}

export const ReportPreview: React.FC<ReportPreviewProps> = ({ data }) => {
  const incidentOptions = [
    "Citizen knew their rights",
    "Camera was present",
    "Asked for Name/Badge #",
    "Refused unlawful order",
    "Silence was maintained",
    "Logic was used",
    "Ego was bruised",
    "Feelings were hurt"
  ];

  const hurtLevels = ["Mild", "Moderate", "Severe", "Terminal"];

  return (
    <div className="bg-white text-black p-8 max-w-[210mm] mx-auto shadow-lg print:shadow-none print:w-full print:max-w-none font-serif border-2 border-black relative min-h-[297mm]">
      {/* Header */}
      <div className="border-b-4 border-black pb-4 mb-6 text-center">
        <div className="flex justify-between items-start mb-2">
           <div className="w-24 h-24 border-2 border-black flex items-center justify-center rounded-full">
              <AlertTriangle size={48} />
           </div>
           <div className="flex-1 px-4">
             <h1 className="text-3xl font-bold uppercase tracking-wider mb-1">Department of Public Feelings</h1>
             <h2 className="text-xl font-bold uppercase border-t-2 border-b-2 border-black py-1 inline-block">Official Butt Hurt Report</h2>
             <p className="text-sm mt-2 italic">"To Serve and Protect Egos"</p>
           </div>
           <div className="w-24 h-24 border-2 border-black flex items-center justify-center">
              <div className="text-center text-xs font-bold">
                FORM<br/>BHR-420<br/>REV. 2024
              </div>
           </div>
        </div>
        <div className="flex justify-between text-xs font-mono mt-4 border-t border-black pt-1">
          <span>CASE #: {Math.floor(Math.random() * 100000).toString().padStart(6, '0')}</span>
          <span>PRIORITY: CRITICAL</span>
        </div>
      </div>

      {/* Section 1: Subject Information */}
      <div className="mb-6 border-2 border-black">
        <div className="bg-black text-white px-2 py-1 font-bold uppercase text-sm">Section 1: Subject Information</div>
        <div className="grid grid-cols-2 gap-4 p-4 text-sm">
          <div className="border-b border-black pb-1">
            <span className="font-bold block text-xs uppercase text-gray-600">Name of Hurt Official</span>
            <span className="font-mono text-lg">{data.officerName || "_________________"}</span>
          </div>
          <div className="border-b border-black pb-1">
            <span className="font-bold block text-xs uppercase text-gray-600">Badge / ID Number</span>
            <span className="font-mono text-lg">{data.badgeNumber || "_________________"}</span>
          </div>
          <div className="border-b border-black pb-1 col-span-2">
            <span className="font-bold block text-xs uppercase text-gray-600">Department / Agency</span>
            <span className="font-mono text-lg">{data.department || "_________________"}</span>
          </div>
        </div>
      </div>

      {/* Section 2: Incident Details */}
      <div className="mb-6 border-2 border-black">
        <div className="bg-black text-white px-2 py-1 font-bold uppercase text-sm">Section 2: Incident Details</div>
        <div className="grid grid-cols-2 gap-4 p-4 text-sm">
          <div className="border-b border-black pb-1">
            <span className="font-bold block text-xs uppercase text-gray-600">Date of Incident</span>
            <span className="font-mono text-lg">{data.date}</span>
          </div>
          <div className="border-b border-black pb-1">
            <span className="font-bold block text-xs uppercase text-gray-600">Location</span>
            <span className="font-mono text-lg">{data.location || "_________________"}</span>
          </div>
        </div>
        
        <div className="p-4 border-t border-black">
          <span className="font-bold block text-xs uppercase text-gray-600 mb-2">Cause of Injury (Check all that apply)</span>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {incidentOptions.map((option) => (
              <div key={option} className="flex items-center gap-2">
                {data.incidentTypes.includes(option) ? <CheckSquare size={16} /> : <Square size={16} />}
                <span>{option}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 3: Injury Assessment */}
      <div className="mb-6 border-2 border-black">
        <div className="bg-black text-white px-2 py-1 font-bold uppercase text-sm">Section 3: Injury Assessment</div>
        <div className="p-4">
          <span className="font-bold block text-xs uppercase text-gray-600 mb-2">Severity of Butt Hurt</span>
          <div className="flex justify-between mb-4 border-b border-black pb-4">
            {hurtLevels.map((level) => (
              <div key={level} className="flex flex-col items-center">
                <div className={`w-6 h-6 border-2 border-black rounded-full flex items-center justify-center ${data.hurtLevel === level ? 'bg-black text-white' : ''}`}>
                  {data.hurtLevel === level && <div className="w-3 h-3 bg-white rounded-full" />}
                </div>
                <span className="text-xs font-bold mt-1 uppercase">{level}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-8">
            <span className="font-bold text-sm uppercase">Did the subject cry?</span>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                {data.cryingObserved ? <CheckSquare size={16} /> : <Square size={16} />}
                <span>YES</span>
              </div>
              <div className="flex items-center gap-2">
                {!data.cryingObserved ? <CheckSquare size={16} /> : <Square size={16} />}
                <span>NO</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 4: Narrative */}
      <div className="mb-6 border-2 border-black flex-grow">
        <div className="bg-black text-white px-2 py-1 font-bold uppercase text-sm">Section 4: Narrative of Events</div>
        <div className="p-4 min-h-[150px]">
          <p className="font-mono text-sm whitespace-pre-wrap leading-relaxed">
            {data.narrative || "No narrative provided."}
          </p>
          {/* Lines for writing if empty */}
          {!data.narrative && Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="border-b border-gray-300 h-8 w-full"></div>
          ))}
        </div>
      </div>

      {/* Footer / Signatures */}
      <div className="mt-auto pt-8">
        <div className="grid grid-cols-2 gap-12">
          <div>
            <div className="border-b border-black h-8 mb-1 font-mono text-lg">{data.filedBy}</div>
            <span className="text-xs font-bold uppercase block">Signature of Reporting Citizen</span>
          </div>
          <div>
            <div className="border-b border-black h-8 mb-1"></div>
            <span className="text-xs font-bold uppercase block">Signature of Hurt Official (If able to stop crying)</span>
          </div>
        </div>
        
        <div className="text-center mt-8 text-[10px] uppercase text-gray-500 font-mono">
          This document is a satirical work and not an official government form. 
          Use responsibly. Department of Public Feelings is not a real agency.
        </div>
      </div>

      {/* Stamps */}
      <div className="absolute top-40 right-10 transform rotate-[-15deg] border-4 border-red-700 text-red-700 px-4 py-2 font-black text-4xl opacity-30 pointer-events-none uppercase tracking-widest">
        HURT
      </div>
    </div>
  );
};
