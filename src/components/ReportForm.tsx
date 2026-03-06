import React from 'react';
import { ReportData } from '../types';
import { Printer, FileText, User, MapPin, ShieldAlert, BadgeCheck } from 'lucide-react';

interface ReportFormProps {
  data: ReportData;
  onChange: (data: ReportData) => void;
  onPrint: () => void;
}

export const ReportForm: React.FC<ReportFormProps> = ({ data, onChange, onPrint }) => {
  const handleChange = (field: keyof ReportData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const handleIncidentToggle = (incident: string) => {
    const newIncidents = data.incidentTypes.includes(incident)
      ? data.incidentTypes.filter(i => i !== incident)
      : [...data.incidentTypes, incident];
    handleChange('incidentTypes', newIncidents);
  };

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

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-8">
      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <FileText className="text-blue-600" />
          Report Details
        </h2>
        <button
          onClick={onPrint}
          className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-800 transition-colors font-medium shadow-sm"
        >
          <Printer size={18} />
          Print Report
        </button>
      </div>

      {/* Subject Info */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
          <User size={16} /> Subject Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Officer / Official Name</label>
            <input
              type="text"
              value={data.officerName}
              onChange={(e) => handleChange('officerName', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="e.g. Officer Karen"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Badge / ID Number</label>
            <input
              type="text"
              value={data.badgeNumber}
              onChange={(e) => handleChange('badgeNumber', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="e.g. 80085"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Department / Agency</label>
            <input
              type="text"
              value={data.department}
              onChange={(e) => handleChange('department', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="e.g. Springfield PD"
            />
          </div>
        </div>
      </div>

      {/* Incident Info */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
          <MapPin size={16} /> Incident Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input
              type="date"
              value={data.date}
              onChange={(e) => handleChange('date', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input
              type="text"
              value={data.location}
              onChange={(e) => handleChange('location', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="e.g. Public Sidewalk"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Cause of Injury</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {incidentOptions.map((option) => (
              <label key={option} className="flex items-center gap-2 p-2 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={data.incidentTypes.includes(option)}
                  onChange={() => handleIncidentToggle(option)}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 border-gray-300"
                />
                <span className="text-sm text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Assessment */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
          <ShieldAlert size={16} /> Injury Assessment
        </h3>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Severity Level</label>
          <div className="grid grid-cols-4 gap-2">
            {["Mild", "Moderate", "Severe", "Terminal"].map((level) => (
              <button
                key={level}
                onClick={() => handleChange('hurtLevel', level)}
                className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                  data.hurtLevel === level
                    ? 'bg-red-100 text-red-700 border-2 border-red-500'
                    : 'bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
          <label className="text-sm font-medium text-gray-700">Did the subject cry?</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                checked={data.cryingObserved}
                onChange={() => handleChange('cryingObserved', true)}
                className="text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">Yes</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                checked={!data.cryingObserved}
                onChange={() => handleChange('cryingObserved', false)}
                className="text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">No</span>
            </label>
          </div>
        </div>
      </div>

      {/* Narrative */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
          <BadgeCheck size={16} /> Narrative & Signature
        </h3>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Narrative of Events</label>
          <textarea
            value={data.narrative}
            onChange={(e) => handleChange('narrative', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all h-32 resize-none"
            placeholder="Describe the incident that caused the hurt feelings..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Filed By (Your Name)</label>
          <input
            type="text"
            value={data.filedBy}
            onChange={(e) => handleChange('filedBy', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            placeholder="Citizen Name"
          />
        </div>
      </div>
    </div>
  );
};
