export interface ReportData {
  officerName: string;
  badgeNumber: string;
  department: string;
  date: string;
  location: string;
  incidentTypes: string[];
  hurtLevel: string;
  cryingObserved: boolean;
  narrative: string;
  witnesses: string;
  filedBy: string;
}

export const INITIAL_DATA: ReportData = {
  officerName: "",
  badgeNumber: "",
  department: "",
  date: new Date().toISOString().split('T')[0],
  location: "",
  incidentTypes: [],
  hurtLevel: "Moderate",
  cryingObserved: false,
  narrative: "",
  witnesses: "",
  filedBy: "",
};
