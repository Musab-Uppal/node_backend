export interface MaterialityScore {
  id: string;
  companyId: string;
  esgTopicId: string;
  impactMaterialityScore: number;
  financialMaterialityScore: number;
  assessmentDate: Date;
  fiscalYear: number;
  justification?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  version: number;
}

export interface MaterialityAssessment {
  id: string;
  companyId: string;
  assessmentPeriod: string; // e.g., "2023"
  status: "draft" | "submitted" | "approved";
  scores: MaterialityScore[];
  overallImpactScore?: number;
  overallFinancialScore?: number;
  createdBy: string;
  createdAt: Date;
}
