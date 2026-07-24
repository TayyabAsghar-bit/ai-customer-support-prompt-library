import { PromptTemplate } from '../types';

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: 'refund-request',
    title: 'Refund Request Handler',
    category: 'Refund',
    description: 'Empathetic and structured prompt for handling customer refund claims while adhering to company return policies.',
    role: 'You are an experienced customer support specialist.',
    contextTemplate: 'The customer ({Customer Name}) has requested a full refund for {Product Name} (Order #{Order Number}) due to {Customer Issue}.',
    task: 'Write a professional, clear, and reassuring reply regarding their refund status.',
    format: [
      'Greeting with customer name',
      'Empathetic acknowledgment of the refund request',
      'Clear refund status & timeline (3-5 business days)',
      'Instructions for item return or receipt confirmation',
      'Polite closing'
    ],
    constraints: [
      'Professional tone',
      'Clear language',
      'Maximum 200 words',
      'Positive language',
      'No unnecessary repetition'
    ],
    defaultValues: {
      customerName: 'Sarah Jenkins',
      productName: 'Aura Wireless Headphones',
      orderNumber: 'ORD-88392',
      issueType: 'Refund',
      customerIssue: 'Product was not compatible with legacy device and customer requested return refund within 14 days.',
      tone: 'Empathetic',
      replyLength: 'Medium',
      language: 'English'
    },
    tag: 'Popular'
  },
  {
    id: 'shipping-delay',
    title: 'Shipping & Delivery Delay Response',
    category: 'Delivery Delay',
    description: 'Proactively resolve customer anxiety over delayed order delivery with real-time tracking reassurance and clear next steps.',
    role: 'You are an experienced customer support specialist.',
    contextTemplate: 'The customer ({Customer Name}) is inquiring about delayed delivery for {Product Name} (Order #{Order Number}). Issue noted: {Customer Issue}.',
    task: 'Write a reassuring email providing shipment tracking status, reason for delay, and delivery estimate.',
    format: [
      'Warm greeting',
      'Apology for the shipment delay',
      'Updated delivery estimate and carrier tracking reference',
      'Proactive offer for compensation or free priority shipping on next order',
      'Support team sign-off'
    ],
    constraints: [
      'Professional tone',
      'Clear language',
      'Maximum 200 words',
      'Positive language',
      'No unnecessary repetition'
    ],
    defaultValues: {
      customerName: 'Alex Rivera',
      productName: 'Ergonomic Desk Chair',
      orderNumber: 'ORD-55421',
      issueType: 'Delivery Delay',
      customerIssue: 'Order shipment has been stuck at regional hub for 3 days past estimated delivery date.',
      tone: 'Professional',
      replyLength: 'Medium',
      language: 'English'
    },
    tag: 'High Priority'
  },
  {
    id: 'damaged-product',
    title: 'Damaged / Defective Product Resolution',
    category: 'Product Defect',
    description: 'Immediate action plan prompt for customers who received damaged goods, offering express replacement or instant store credit.',
    role: 'You are an experienced customer support specialist.',
    contextTemplate: 'Customer {Customer Name} reported receiving a defective or damaged item ({Product Name}, Order #{Order Number}). Details: {Customer Issue}.',
    task: 'Provide a swift resolution offering an express replacement item with prepaid return label.',
    format: [
      'Immediate sincere apology',
      'Offer express replacement unit at zero additional cost',
      'Provide return instructions with prepaid shipping label link',
      'Confirm tracking email notification',
      'Professional closing'
    ],
    constraints: [
      'Empathetic and positive tone',
      'Clear language',
      'Maximum 200 words',
      'No policy jargon',
      'No unnecessary repetition'
    ],
    defaultValues: {
      customerName: 'David Chen',
      productName: 'Smart LED Monitor Lamp',
      orderNumber: 'ORD-99210',
      issueType: 'Product Defect',
      customerIssue: 'Screen flickering continuously after unboxing and connecting to USB-C power.',
      tone: 'Empathetic',
      replyLength: 'Detailed',
      language: 'English'
    },
    tag: 'Critical'
  },
  {
    id: 'technical-support',
    title: 'Technical Support Troubleshooting Guide',
    category: 'Technical Support',
    description: 'Step-by-step technical response prompt for resolving software glitches, login errors, or hardware configuration issues.',
    role: 'You are an experienced customer support specialist.',
    contextTemplate: 'The user ({Customer Name}) is facing technical issues with {Product Name} (Order #{Order Number}). Issue description: {Customer Issue}.',
    task: 'Provide actionable, easy-to-follow troubleshooting instructions to solve the technical issue.',
    format: [
      'Friendly technical greeting',
      'Acknowledge technical glitch and set realistic expectations',
      'Numbered step-by-step troubleshooting checklist',
      'Escalation link if issue persists',
      'Closing sign-off'
    ],
    constraints: [
      'Simple, jargon-free instructions',
      'Clear step formatting',
      'Maximum 200 words',
      'Encouraging tone',
      'No unnecessary repetition'
    ],
    defaultValues: {
      customerName: 'Elena Rostova',
      productName: 'Cloud Sync Desktop App v4.2',
      orderNumber: 'ORD-33104',
      issueType: 'Technical Support',
      customerIssue: 'Application displays error code 403 during automatic background file synchronization.',
      tone: 'Friendly',
      replyLength: 'Detailed',
      language: 'English'
    },
    tag: 'Technical'
  },
  {
    id: 'billing-problem',
    title: 'Billing & Overcharge Inquiry',
    category: 'Billing Issue',
    description: 'Clear, reassuring response template for resolving double billing, unauthorized charges, or invoice discrepancies.',
    role: 'You are an experienced customer support specialist.',
    contextTemplate: 'Customer {Customer Name} flagged a billing discrepancy regarding {Product Name} (Order #{Order Number}). Details: {Customer Issue}.',
    task: 'Explain the charge correction, issue invoice adjustment, and confirm financial resolution.',
    format: [
      'Formal respectful greeting',
      'Clear acknowledgment of the invoice discrepancy',
      'Explanation of billing review & credit adjustment details',
      'Receipt attached notification',
      'Formal closing'
    ],
    constraints: [
      'Formal and precise tone',
      'Clear numbers & facts',
      'Maximum 200 words',
      'Positive language',
      'No unnecessary repetition'
    ],
    defaultValues: {
      customerName: 'Marcus Vance',
      productName: 'SaaS Enterprise Subscription',
      orderNumber: 'INV-2026-90',
      issueType: 'Billing Issue',
      customerIssue: 'Billed twice for annual renewal on the same billing date.',
      tone: 'Formal',
      replyLength: 'Medium',
      language: 'English'
    },
    tag: 'Financial'
  },
  {
    id: 'general-inquiry',
    title: 'General Customer Inquiry & Info Request',
    category: 'General Inquiry',
    description: 'Versatile prompt template for answering general product questions, warranty information, or account updates.',
    role: 'You are an experienced customer support specialist.',
    contextTemplate: 'The customer ({Customer Name}) has asked a general inquiry regarding {Product Name} (Order #{Order Number}). Inquiry: {Customer Issue}.',
    task: 'Provide a helpful, accurate, and welcoming response with relevant resource links.',
    format: [
      'Welcoming greeting',
      'Direct answer to customer inquiry',
      'Key details & links to documentation/FAQ',
      'Proactive offer for further assistance',
      'Friendly closing'
    ],
    constraints: [
      'Friendly & welcoming tone',
      'Clear language',
      'Maximum 200 words',
      'Positive language',
      'No unnecessary repetition'
    ],
    defaultValues: {
      customerName: 'Amina Ali',
      productName: 'Smart Home Hub',
      orderNumber: 'ORD-10492',
      issueType: 'General Inquiry',
      customerIssue: 'Inquiring if device supports multi-room audio sync with third-party speakers.',
      tone: 'Friendly',
      replyLength: 'Short',
      language: 'English'
    },
    tag: 'Standard'
  }
];
