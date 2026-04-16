import { User, Plan } from './types';
import { v4 as uuidv4 } from 'uuid';

// Mock database
let users: User[] = [
  {
    id: uuidv4(),
    email: 'test@example.com',
    name: 'Test User',
    plan: Plan.FREE,
    scans_used_today: 0,
    last_reset_date: new Date().toISOString().split('T')[0],
  }
];

export const getUserByEmail = (email: string): User | undefined => {
  const user = users.find((u) => u.email === email);
  if (user) {
    return checkAndResetUsage(user);
  }
  return user;
};

export const createUser = (email: string, name: string): User => {
  const newUser: User = {
    id: uuidv4(),
    email,
    name,
    plan: Plan.FREE,
    scans_used_today: 0,
    last_reset_date: new Date().toISOString().split('T')[0],
  };
  users.push(newUser);
  return newUser;
};

export const updateUser = (email: string, updates: Partial<User>): User | undefined => {
  const index = users.findIndex((u) => u.email === email);
  if (index !== -1) {
    users[index] = { ...users[index], ...updates };
    return users[index];
  }
  return undefined;
};

const checkAndResetUsage = (user: User): User => {
  const today = new Date().toISOString().split('T')[0];
  if (user.last_reset_date !== today) {
    user.scans_used_today = 0;
    user.last_reset_date = today;
    updateUser(user.email, { scans_used_today: 0, last_reset_date: today });
  }
  return user;
};
