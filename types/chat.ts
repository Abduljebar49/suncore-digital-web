export interface FAQItem {
  question: string;
  answer: string;
  disclaimer?: boolean;
}

export interface FAQData {
  faqs: FAQItem[];
}