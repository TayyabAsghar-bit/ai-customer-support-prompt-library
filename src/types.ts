export type IssueType = 
  | 'Refund'
  | 'Delivery Delay'
  | 'Product Defect'
  | 'Billing Issue'
  | 'Technical Support'
  | 'General Inquiry';

export type Tone = 'Friendly' | 'Professional' | 'Formal' | 'Empathetic';

export type ReplyLength = 'Short' | 'Medium' | 'Detailed';

export type Language = 'English' | 'Urdu';

export interface PromptFormData {
  customerName: string;
  customerIssue: string;
  productName: string;
  orderNumber: string;
  issueType: IssueType;
  tone: Tone;
  replyLength: ReplyLength;
  language: Language;
}

export interface PromptTemplate {
  id: string;
  title: string;
  category: IssueType;
  description: string;
  role: string;
  contextTemplate: string;
  task: string;
  format: string[];
  constraints: string[];
  defaultValues: Partial<PromptFormData>;
  tag: string;
}

export interface HistoryItem {
  id: string;
  createdAt: string;
  formData: PromptFormData;
  generatedPrompt: string;
  aiResponse: string;
}

export interface DashboardStatsData {
  totalPrompts: number;
  generatedToday: number;
  templatesCount: number;
  historyCount: number;
  hoursSaved: number;
  csatRating: number;
}
