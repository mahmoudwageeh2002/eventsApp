import AsyncStorage from '@react-native-async-storage/async-storage';
import { encode } from 'base-64';

export interface LoginResponse {
  user: {
    id: string;
    email: string;
    name: string;
  };
  token: string;
}

export interface RegisterResponse {
  user: {
    id: string;
    email: string;
    name: string;
  };
  token: string;
}

interface StoredUser {
  id: string;
  email: string;
  password: string;
  name: string;
  createdAt: string;
}

const USERS_STORAGE_KEY = 'registered_users';

// Helper function to hash password (simple implementation for demo)
const hashPassword = (password: string): string => {
  // In a real app, use proper password hashing like bcrypt
  return encode(password + 'salt_key_eventsapp');
};

// Helper function to get all registered users
const getRegisteredUsers = async (): Promise<StoredUser[]> => {
  try {
    const usersData = await AsyncStorage.getItem(USERS_STORAGE_KEY);
    return usersData ? JSON.parse(usersData) : [];
  } catch {
    return [];
  }
};

// Helper function to save users
const saveUsers = async (users: StoredUser[]): Promise<void> => {
  await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
};

export const authApi = {
  // Login function with proper validation
  login: async (email: string, password: string): Promise<LoginResponse> => {
    // Simulate API delay
    await new Promise<void>(resolve => setTimeout(resolve, 1000));

    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    // Get registered users from storage
    const users = await getRegisteredUsers();
    const hashedPassword = hashPassword(password);

    // Find user with matching email and password
    const user = users.find(
      u =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === hashedPassword,
    );

    if (!user) {
      throw new Error('Invalid email or password');
    }

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
      token: 'jwt-token-' + user.id + '-' + Date.now(),
    };
  },

  // Register function with proper validation and storage
  register: async (
    email: string,
    password: string,
    name: string,
  ): Promise<RegisterResponse> => {
    // Simulate API delay
    await new Promise<void>(resolve => setTimeout(resolve, 1000));

    if (!email || !password || !name) {
      throw new Error('All fields are required');
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Please enter a valid email address');
    }

    // Password validation
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters long');
    }

    // Get existing users
    const users = await getRegisteredUsers();

    // Check if email already exists
    const existingUser = users.find(
      u => u.email.toLowerCase() === email.toLowerCase(),
    );

    if (existingUser) {
      throw new Error('An account with this email already exists');
    }

    // Create new user
    const newUser: StoredUser = {
      id: Date.now().toString(),
      email: email.toLowerCase(),
      password: hashPassword(password),
      name: name.trim(),
      createdAt: new Date().toISOString(),
    };

    // Save new user
    users.push(newUser);
    await saveUsers(users);

    return {
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
      },
      token: 'jwt-token-' + newUser.id + '-' + Date.now(),
    };
  },

  // Helper function to get all registered users (for debugging)
  getAllUsers: async (): Promise<Omit<StoredUser, 'password'>[]> => {
    const users = await getRegisteredUsers();
    return users.map(user => ({
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt,
    }));
  },

  // Helper function to check if email exists
  checkEmailExists: async (email: string): Promise<boolean> => {
    const users = await getRegisteredUsers();
    return users.some(u => u.email.toLowerCase() === email.toLowerCase());
  },

  // Real API calls would look like this:
  /*
  login: async (email: string, password: string): Promise<LoginResponse> => {
    const response = await apiClient.post('/auth/login', { email, password });
    return response.data;
  },

  register: async (email: string, password: string, name: string): Promise<RegisterResponse> => {
    const response = await apiClient.post('/auth/register', { email, password, name });
    return response.data;
  },
  */
};
