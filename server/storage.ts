// Simple storage interface for portfolio data
export interface IStorage {
  // Add storage methods here if needed for future features
}

export class MemStorage implements IStorage {
  constructor() {
    // Initialize storage for any future data needs
  }
}

export const storage = new MemStorage();
