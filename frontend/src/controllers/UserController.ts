import { UserService } from '../services/UserService';
import { User } from '../types';

export class UserController {
  private static instance: UserController;
  private users: User[] = [];
  private listeners: Array<() => void> = [];

  private constructor() {}

  static getInstance(): UserController {
    if (!UserController.instance) {
      UserController.instance = new UserController();
    }
    return UserController.instance;
  }

  // Subscribe to state changes
  subscribe(listener: () => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify(): void {
    this.listeners.forEach(listener => listener());
  }

  // Get current users
  getUsers(): User[] {
    return [...this.users];
  }

  // Load users from API
  async loadUsers(): Promise<User[]> {
    try {
      this.users = await UserService.getAllUsers();
      this.notify();
      return this.users;
    } catch (error) {
      console.error('Failed to load users:', error);
      throw error;
    }
  }

  // Create a new user
  async createUser(userData: Omit<User, 'id' | 'created_at' | 'updated_at'>): Promise<User> {
    try {
      const newUser = await UserService.createUser(userData);
      this.users.push(newUser);
      this.notify();
      return newUser;
    } catch (error) {
      console.error('Failed to create user:', error);
      throw error;
    }
  }

  // Update an existing user
  async updateUser(id: string, userData: Partial<User>): Promise<User> {
    try {
      const updatedUser = await UserService.updateUser(id, userData);
      const index = this.users.findIndex(user => user.id === id);
      if (index !== -1) {
        this.users[index] = updatedUser;
        this.notify();
      }
      return updatedUser;
    } catch (error) {
      console.error('Failed to update user:', error);
      throw error;
    }
  }

  // Delete a user
  async deleteUser(id: string): Promise<void> {
    try {
      await UserService.deleteUser(id);
      this.users = this.users.filter(user => user.id !== id);
      this.notify();
    } catch (error) {
      console.error('Failed to delete user:', error);
      throw error;
    }
  }

  // Get user by ID
  getUserById(id: string): User | undefined {
    return this.users.find(user => user.id === id);
  }

  // Search users
  searchUsers(query: string): User[] {
    const lowercaseQuery = query.toLowerCase();
    return this.users.filter(
      user =>
        (user.name?.toLowerCase().includes(lowercaseQuery)) ||
        user.email.toLowerCase().includes(lowercaseQuery)
    );
  }
}
