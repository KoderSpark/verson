export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  experience: string;
  posted: string;
  description: string;
}

export const jobsByCompany: Record<string, Job[]> = {
  '1': [
    { id: 'j1', title: 'Senior Scientist – mRNA Formulation', department: 'R&D', location: 'Boston, MA', type: 'Full-time', experience: '5–8 years', posted: '2024-12-01', description: 'Lead LNP formulation development for clinical-stage mRNA therapeutics.' },
    { id: 'j2', title: 'Clinical Operations Manager', department: 'Clinical', location: 'San Francisco, CA', type: 'Full-time', experience: '6+ years', posted: '2024-11-20', description: 'Manage Phase II/III oncology trial operations across multiple sites.' },
    { id: 'j3', title: 'Regulatory Affairs Specialist', department: 'Regulatory', location: 'Remote', type: 'Remote', experience: '3–5 years', posted: '2024-11-15', description: 'Support IND/NDA submissions and FDA interactions for pipeline programs.' },
    { id: 'j4', title: 'Bioinformatics Engineer', department: 'R&D', location: 'Boston, MA', type: 'Full-time', experience: '4–6 years', posted: '2024-12-05', description: 'Develop computational pipelines for genomics and proteomics data analysis.' },
    { id: 'j5', title: 'Quality Assurance Lead', department: 'Quality', location: 'Boston, MA', type: 'Full-time', experience: '5+ years', posted: '2024-10-30', description: 'Oversee GMP quality systems and CAPA management for clinical manufacturing.' },
  ],
  '2': [
    { id: 'j1', title: 'AI/ML Engineer – Drug Discovery', department: 'Engineering', location: 'San Francisco, CA', type: 'Full-time', experience: '3–5 years', posted: '2024-12-10', description: 'Build ML models for target identification and drug-candidate screening.' },
    { id: 'j2', title: 'Life Sciences Solutions Consultant', department: 'Sales', location: 'New York, NY', type: 'Full-time', experience: '5+ years', posted: '2024-11-28', description: 'Drive AI platform adoption across biopharma and CRO accounts.' },
    { id: 'j3', title: 'Data Scientist – Clinical Analytics', department: 'Data Science', location: 'Remote', type: 'Remote', experience: '2–4 years', posted: '2024-12-01', description: 'Analyze real-world evidence and clinical trial datasets using LLMs.' },
  ],
  '3': [
    { id: 'j1', title: 'GMP Manufacturing Supervisor', department: 'Manufacturing', location: 'Munich, Germany', type: 'Full-time', experience: '5–8 years', posted: '2024-11-25', description: 'Supervise biologics batch manufacturing operations under GMP compliance.' },
    { id: 'j2', title: 'Process Development Scientist', department: 'R&D', location: 'Munich, Germany', type: 'Full-time', experience: '4–6 years', posted: '2024-12-03', description: 'Optimize upstream/downstream bioprocessing for clinical supply.' },
    { id: 'j3', title: 'QC Analyst – Biologics', department: 'Quality Control', location: 'Amsterdam, Netherlands', type: 'Full-time', experience: '2–4 years', posted: '2024-11-18', description: 'Perform analytical testing (HPLC, ELISA, cell-based assays) for release testing.' },
    { id: 'j4', title: 'Regulatory CMC Manager', department: 'Regulatory', location: 'Remote', type: 'Remote', experience: '6+ years', posted: '2024-10-22', description: 'Prepare CMC sections for global regulatory submissions (FDA/EMA).' },
  ],
  '4': [
    { id: 'j1', title: 'Clinical Trial Manager', department: 'Clinical Operations', location: 'London, UK', type: 'Full-time', experience: '5–7 years', posted: '2024-12-08', description: 'Manage Phase I–III clinical trials across EMEA for pharma clients.' },
    { id: 'j2', title: 'Biostatistician', department: 'Biostatistics', location: 'London, UK', type: 'Full-time', experience: '4–6 years', posted: '2024-11-30', description: 'Design statistical analysis plans and perform interim analyses for sponsor studies.' },
    { id: 'j3', title: 'Medical Writer', department: 'Medical Writing', location: 'Remote', type: 'Remote', experience: '3–5 years', posted: '2024-12-02', description: 'Author clinical study reports, investigator brochures, and regulatory documents.' },
    { id: 'j4', title: 'Data Manager – EDC Systems', department: 'Data Management', location: 'Singapore', type: 'Full-time', experience: '2–4 years', posted: '2024-11-10', description: 'Manage clinical data using Medidata Rave and lead database lock activities.' },
  ],
  '5': [
    { id: 'j1', title: 'Robotics Software Engineer – Surgical Systems', department: 'Engineering', location: 'Tokyo, Japan', type: 'Full-time', experience: '4–7 years', posted: '2024-12-05', description: 'Develop motion planning and control algorithms for surgical robotic platforms.' },
    { id: 'j2', title: 'Systems Verification Engineer', department: 'Quality & Regulatory', location: 'Detroit, MI', type: 'Full-time', experience: '3–5 years', posted: '2024-11-22', description: 'Lead V&V activities for IEC 62304 compliant software in medical devices.' },
    { id: 'j3', title: 'Regulatory Affairs Engineer – FDA 510(k)', department: 'Regulatory', location: 'Remote', type: 'Remote', experience: '4–6 years', posted: '2024-11-15', description: 'Prepare 510(k) submissions and manage FDA pre-submission meetings.' },
  ],
  '6': [
    { id: 'j1', title: 'EHR Implementation Consultant', department: 'Professional Services', location: 'Nashville, TN', type: 'Full-time', experience: '3–5 years', posted: '2024-12-07', description: 'Lead CeruleanEHR implementations at large health system clients.' },
    { id: 'j2', title: 'Clinical Informatics Analyst', department: 'Product', location: 'Austin, TX', type: 'Full-time', experience: '4–6 years', posted: '2024-11-28', description: 'Translate clinical workflows into product requirements using HL7 FHIR standards.' },
    { id: 'j3', title: 'HIPAA Compliance Officer', department: 'Legal & Compliance', location: 'Nashville, TN', type: 'Full-time', experience: '6+ years', posted: '2024-11-05', description: 'Oversee HIPAA/HITRUST compliance program and conduct internal audits.' },
    { id: 'j4', title: 'Healthcare Data Engineer', department: 'Engineering', location: 'Remote', type: 'Remote', experience: '3–5 years', posted: '2024-12-01', description: 'Build interoperability pipelines using FHIR APIs and cloud infrastructure.' },
  ],
};
