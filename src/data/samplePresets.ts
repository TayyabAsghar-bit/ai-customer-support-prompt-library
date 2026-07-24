import { PromptFormData } from '../types';

export interface SamplePreset {
  id: string;
  label: string;
  badge: string;
  data: PromptFormData;
}

export const SAMPLE_PRESETS: SamplePreset[] = [
  {
    id: 'preset-1',
    label: 'Refund: E-commerce Order',
    badge: 'Refund',
    data: {
      customerName: 'Sarah Jenkins',
      customerIssue: 'Received wrong color item and requested a full refund as per return window policy.',
      productName: 'Aura Wireless Headphones',
      orderNumber: 'ORD-88392',
      issueType: 'Refund',
      tone: 'Empathetic',
      replyLength: 'Medium',
      language: 'English'
    }
  },
  {
    id: 'preset-2',
    label: 'Delay: Courier Tracking Stuck',
    badge: 'Delivery',
    data: {
      customerName: 'Alex Rivera',
      customerIssue: 'Courier package status hasn\'t updated in 4 days and delivery is overdue.',
      productName: 'Ergonomic Desk Chair',
      orderNumber: 'ORD-55421',
      issueType: 'Delivery Delay',
      tone: 'Professional',
      replyLength: 'Medium',
      language: 'English'
    }
  },
  {
    id: 'preset-3',
    label: 'Tech: App Login Glitch',
    badge: 'Tech Support',
    data: {
      customerName: 'Elena Rostova',
      customerIssue: 'Getting screen freeze error code 403 when syncing cloud database.',
      productName: 'Cloud Sync App v4.2',
      orderNumber: 'ORD-33104',
      issueType: 'Technical Support',
      tone: 'Friendly',
      replyLength: 'Detailed',
      language: 'English'
    }
  },
  {
    id: 'preset-4',
    label: 'Urdu: Refund Response',
    badge: 'Urdu Language',
    data: {
      customerName: 'Muhammad Tariq',
      customerIssue: 'Customer received damaged package and requested Urdu language refund update.',
      productName: 'Smart Watch Series 5',
      orderNumber: 'ORD-90112',
      issueType: 'Product Defect',
      tone: 'Empathetic',
      replyLength: 'Medium',
      language: 'Urdu'
    }
  }
];
