// أنواع البيانات لنظام إحصائيات المختبر

export interface DailyStats {
  id: string;
  date: string;
  phlebotomy: PhlebotomyStats;
  parasitology: ParasitologyStats;
  hematology: HematologyStats;
  clinicalChemistry: ClinicalChemistryDevice[];
}

export interface PhlebotomyStats {
  patientCount: number;
  gelTube: number;
  edtaTube: number;
}

export interface ParasitologyStats {
  GUE: number;
  GSE: number;
  hPylori: number;
}

export interface HematologyStats {
  CBC: number;
  ESR: number;
  bleedingTime: number;
  clottingTime: number;
  bloodGroup: number;
}

export interface ClinicalChemistryDevice {
  deviceName: string;
  tests: ChemistryTest[];
}

export interface ChemistryTest {
  name: string;
  count: number;
}

export interface DeviceConfig {
  name: string;
  tests: string[];
}

export const CLINICAL_CHEMISTRY_DEVICES: DeviceConfig[] = [
  {
    name: 'Biorex',
    tests: ['Glucose', 'Urea', 'Creatinine', 'Triglyceride', 'Cholesterol', 'HDL', 'LDL', 'Uric Acid', 'GOT (AST)', 'GPT (ALT)', 'ALP', 'Total Bilirubin', 'Direct Bilirubin', 'Pregnancy Test', 'HbA1c', 'ACR']
  },
  {
    name: 'Biolis 30',
    tests: ['Glucose', 'Urea', 'Creatinine', 'Triglyceride', 'Cholesterol', 'HDL', 'LDL', 'Uric Acid', 'GOT (AST)', 'GPT (ALT)', 'ALP', 'Total Bilirubin', 'Direct Bilirubin', 'Pregnancy Test', 'HbA1c', 'ACR']
  },
  {
    name: 'Manol',
    tests: ['Glucose', 'Urea', 'Creatinine', 'Triglyceride', 'Cholesterol', 'HDL', 'LDL', 'Uric Acid', 'GOT (AST)', 'GPT (ALT)', 'ALP', 'Total Bilirubin', 'Direct Bilirubin', 'Pregnancy Test', 'HbA1c', 'ACR']
  },
  {
    name: 'HbA1c Device',
    tests: ['HbA1c']
  }
];

export const DEVICE_NAMES: Record<string, string> = {
  'Biorex': 'بيوريكس',
  'Biolis 30': 'بيوليس 30',
  'Manol': 'مانول',
  'HbA1c Device': 'جهاز HbA1c'
};

export const TEST_NAMES: Record<string, string> = {
  'Glucose': 'جلوكوز',
  'Urea': 'يوريا',
  'Creatinine': 'كرياتينين',
  'Triglyceride': 'ثلاثي الغليسريد',
  'Cholesterol': 'كوليسترول',
  'HDL': 'HDL',
  'LDL': 'LDL',
  'Uric Acid': 'حمض اليوريك',
  'GOT (AST)': 'GOT (AST)',
  'GPT (ALT)': 'GPT (ALT)',
  'ALP': 'ALP',
  'Total Bilirubin': 'البيليروبين الكلي',
  'Direct Bilirubin': 'البيليروبين المباشر',
  'Pregnancy Test': 'اختبار الحمل',
  'HbA1c': 'HbA1c',
  'ACR': 'ACR'
};
