import { User } from '../types';

export class UserModel {
  private users: Map<string, User> = new Map();

  // Local storage keys
  private static STORAGE_KEY = 'app_users';

  constructor() {
    this.loadFromStorage();
  }

  // Load users from localStorage
  private loadFromStorage(): void {
    try {
      const stored = localStorage.getItem(UserModel.STORAGE_KEY);
      if (stored) {
        const users: User[] = JSON.parse(stored);
        users.forEach(user => {
          if (user.id) {
            this.users.set(user.id, user);
          }
        });
      }
    } catch (error) {
      console.error('Failed to load users from storage:', error);
    }
  }

  // Save users to localStorage
  private saveToStorage(): void {
    try {
      const users = Array.from(this.users.values());
      localStorage.setItem(UserModel.STORAGE_KEY, JSON.stringify(users));
    } catch (error) {
      console.error('Failed to save users to storage:', error);
    }
  }

  // Get all users
  getAllUsers(): User[] {
    return Array.from(this.users.values());
  }

  // Get user by ID
  getUserById(id: string): User | undefined {
    return this.users.get(id);
  }

  // Add or update user
  setUser(user: User): void {
    if (user.id) {
      this.users.set(user.id, user);
      this.saveToStorage();
    }
  }

  // Remove user
  removeUser(id: string): boolean {
    const deleted = this.users.delete(id);
    if (deleted) {
      this.saveToStorage();
    }
    return deleted;
  }

  // Clear all users
  clearUsers(): void {
    this.users.clear();
    this.saveToStorage();
  }

  // Set multiple users (useful for bulk updates from API)
  setUsers(users: User[]): void {
    this.users.clear();
    users.forEach(user => {
      if (user.id) {
        this.users.set(user.id, user);
      }
    });
    this.saveToStorage();
  }

  // Check if user exists
  hasUser(id: string): boolean {
    return this.users.has(id);
  }

  // Get user count
  getUserCount(): number {
    return this.users.size;
  }

  // Search users by name or email
  searchUsers(query: string): User[] {
    const lowercaseQuery = query.toLowerCase();
    return Array.from(this.users.values()).filter(
      user =>
        (user.name?.toLowerCase().includes(lowercaseQuery)) ||
        user.email.toLowerCase().includes(lowercaseQuery)
    );
  }
}
