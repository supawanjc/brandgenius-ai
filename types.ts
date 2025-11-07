
import { Chat } from "@google/genai";

export interface Color {
  name: string;
  hex: string;
  usage: string;
}

export interface FontPair {
  header: {
    name: string;
    description: string;
  };
  body: {
    name: string;
    description: string;
  };
}

export interface BrandBible {
  primaryLogo: string;
  secondaryMark1: string;
  secondaryMark2: string;
  colors: Color[];
  fonts: FontPair;
}

export interface ChatMessage {
  sender: 'user' | 'model';
  text: string;
}

export type ActiveView = 'brand' | 'chat' | 'image';

export interface ChatSession {
    chat: Chat;
}
