import { ToastVariant } from "@/components/ToastProvider";

export interface ToastItem { 
    id: number; 
    message: string; 
    variant: ToastVariant; 
    duration: number 
};

export interface ToastContextType {
  push: (message: string, variant?: ToastVariant, durationMs?: number) => void;
  info: (m: string, d?: number) => void;
  success: (m: string, d?: number) => void;
  warning: (m: string, d?: number) => void;
  error: (m: string, d?: number) => void;
};
