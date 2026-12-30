export type Project = {
  id: string
  title: string
  description: string
  owner: string
  therapeuticArea: string
  diseaseArea: string
  phase: string
  analysisType: string
  lastUpdated: string
  match: number
  access: 'Non-Restricted' | 'Restricted'
  covariates: string
}

export type IndexedFile = {
  name: string
  path: string
  projectId: string
  projectLabel: string
  size: string
  modified: string
  kind: string
  indexed: boolean
  match: number
  snippet?: string
  note?: string
}

export type FolderHit = {
  name: string
  path: string
  projectId: string
  detail: string
}

export const currentUser = {
  name: 'Dr. Maya Lin',
  role: 'Pharmacometrician',
  access: 'Standard Access',
  initials: 'ML',
}

export const projects: Project[] = [
  {
    id: 'CAPE-2025-014',
    title: 'Solid Tumor Population PK & Exposure-Response Analysis',
    description:
      'Evaluates population pharmacokinetics of Compound JNJ-8842 across NSCLC and solid tumor cohorts, including renal impairment covariate testing and AUCss efficacy modeling.',
    owner: 'Dr. Elena Vance',
    therapeuticArea: 'Oncology',
    diseaseArea: 'NSCLC',
    phase: 'Phase IIb',
    analysisType: 'Population PK + E-R',
    lastUpdated: 'Dec 14, 2026',
    match: 96,
    access: 'Non-Restricted',
    covariates: 'CrCL, Body Weight',
  },
  {
    id: 'CAPE-2024-089',
    title: 'Metastatic Melanoma PopPK & Dose Escalation Assessment',
    description:
      'Nonlinear mixed-effects modeling characterizing inter-individual variability and safety exposure thresholds across escalating IV cohorts.',
    owner: 'Dr. Marcus Chen',
    therapeuticArea: 'Oncology',
    diseaseArea: 'Melanoma',
    phase: 'Phase IIa',
    analysisType: 'Population PK',
    lastUpdated: 'Nov 28, 2026',
    match: 91,
    access: 'Non-Restricted',
    covariates: 'CrCL, Albumin',
  },
  {
    id: 'CAPE-2023-112',
    title: 'EGFR-Mutant NSCLC Dose Escalation Exposure-Response',
    description:
      'Exposure-response analysis linking AUCss to safety and efficacy endpoints in EGFR-mutant NSCLC using NONMEM 7.5.',
    owner: 'Dr. Priya Nair',
    therapeuticArea: 'Oncology',
    diseaseArea: 'NSCLC',
    phase: 'Phase I/II',
    analysisType: 'Exposure-Response',
    lastUpdated: 'Aug 19, 2026',
    match: 87,
    access: 'Non-Restricted',
    covariates: 'Dose, Baseline ECOG',
  },
  {
    id: 'CAPE-2025-031',
    title: 'Renal Impairment PK Bridging Study',
    description:
      'Compares apparent clearance in mild and moderate renal impairment against matched controls for dose adjustment recommendations.',
    owner: 'Dr. Owen Patel',
    therapeuticArea: 'Oncology',
    diseaseArea: 'Solid Tumor',
    phase: 'Phase I',
    analysisType: 'Population PK',
    lastUpdated: 'Oct 02, 2026',
    match: 84,
    access: 'Non-Restricted',
    covariates: 'CrCL, Age',
  },
  {
    id: 'CAPE-2026-004',
    title: 'Immuno-Oncology Exposure Safety Assessment',
    description:
      'Evaluates exposure-safety relationships for a checkpoint inhibitor combination, including dose escalation stopping rules.',
    owner: 'Dr. Hannah Cole',
    therapeuticArea: 'Immunology',
    diseaseArea: 'Melanoma',
    phase: 'Phase Ib',
    analysisType: 'Exposure-Response',
    lastUpdated: 'Dec 01, 2026',
    match: 78,
    access: 'Restricted',
    covariates: 'Body Weight, ADA status',
  },
]

export const files: IndexedFile[] = [
  {
    name: 'exposure_response_safety_report.Rmd',
    path: '/CAPE-2025-014/reports/final/',
    projectId: 'CAPE-2025-014',
    projectLabel: 'Oncology PopPK',
    size: '142 KB',
    modified: 'Dec 14, 2026',
    kind: 'R Markdown',
    indexed: true,
    match: 97,
    snippet:
      '"...Patients with moderate renal impairment (CrCL 30–59 mL/min) demonstrated a 28% reduction in apparent clearance during dose escalation cohorts, warranting a 150 mg QD starting dose in the safety assessment..."',
  },
  {
    name: 'run104_poppk_renal.ctl',
    path: '/CAPE-2025-014/models/poppk/',
    projectId: 'CAPE-2025-014',
    projectLabel: 'Oncology PopPK',
    size: '48 KB',
    modified: 'Dec 11, 2026',
    kind: 'NONMEM Control Stream',
    indexed: true,
    match: 93,
    snippet:
      '; Covariate model testing renal impairment (CRCL) on CL/F\n$THETA (0, 14.2) ; CL/F L/h | (0, 0.45) ; CRCL power exponent',
  },
  {
    name: 'nsclc_renal_pk_dataset_v2.sas7bdat',
    path: '/CAPE-2025-014/data/derived/',
    projectId: 'CAPE-2025-014',
    projectLabel: 'Oncology PopPK',
    size: '42.8 MB',
    modified: 'Nov 30, 2026',
    kind: 'SAS7BDAT Binary',
    indexed: false,
    match: 78,
    note: 'Binary SAS dataset (> 500 KB): internal file content is not indexed. Matched via filename and folder path.',
  },
  {
    name: 'poppk_exposure_response_final',
    path: '/CAPE-2025-014/deliverables/poppk_exposure_response_final/',
    projectId: 'CAPE-2025-014',
    projectLabel: 'Oncology PopPK',
    size: 'Folder',
    modified: 'Dec 14, 2026',
    kind: 'Folder',
    indexed: true,
    match: 90,
    snippet:
      'Matched folder name & project metadata (Analysis Type: Population PK, Software: NONMEM 7.5 / PsN).',
  },
]

export const folders: FolderHit[] = [
  {
    name: 'poppk_exposure_response_final',
    path: '/CAPE-2025-014/deliverables/poppk_exposure_response_final/',
    projectId: 'CAPE-2025-014',
    detail:
      'Matched folder name & project metadata (Analysis Type: Population PK, Software: NONMEM 7.5 / PsN).',
  },
]

export const recentSearches = [
  {
    query: 'Oncology population PK analysis',
    when: 'Yesterday',
    detail: '42 authorized results',
    count: 42,
    tone: 'blue' as const,
  },
  {
    query: 'Projects similar to CAPE-2025-014',
    when: 'Dec 26, 2026',
    detail: '3 similar studies',
    count: 3,
    tone: 'purple' as const,
  },
  {
    query: 'renal impairment covariate run104',
    when: 'Dec 22, 2026',
    detail: '9 file snippets',
    count: 9,
    tone: 'green' as const,
  },
]

export const suggestedQueries = [
  '"Show me all projects containing exposure response analysis."',
  '"Find the population PK analysis report even if I don\'t remember the exact filename."',
  '"Find documents mentioning dose escalation and safety assessment."',
]

export const instantSuggestions = [
  {
    query: 'Find projects related to Oncology population PK analysis',
    meta: '12 projects · 19 files',
    icon: 'spark' as const,
  },
  {
    query: 'Find files related to renal impairment',
    meta: 'Indexed content match',
    icon: 'file' as const,
  },
  {
    query: 'Find projects similar to CAPE-2025-014',
    meta: 'Similarity Discovery',
    icon: 'similar' as const,
  },
]
