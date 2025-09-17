import Resolver from '@forge/resolver';
import { storage } from '@forge/api';

const resolver = new Resolver();

// Store for GitHub tokens (in a real app, you'd want more secure storage)
const GITHUB_TOKEN_KEY = 'github_token';

resolver.define('getText', (req) => {
  return 'Hello, world!';
});

// Save GitHub API token to storage
resolver.define('saveGitHubToken', async (req) => {
  try {
    const { token } = req.payload;
    
    if (!token || typeof token !== 'string') {
      throw new Error('Invalid token provided');
    }

    // Store the token
    await storage.set(GITHUB_TOKEN_KEY, token);
    
    return { success: true, message: 'Token saved successfully' };
  } catch (error) {
    console.error('Backend: Error saving GitHub token:', error);
    throw new Error('Failed to save token: ' + error.message);
  }
});

// Check if user is authenticated
resolver.define('checkAuthStatus', async () => {
  try {
    const token = await storage.get(GITHUB_TOKEN_KEY);
    const result = { 
      isAuthenticated: !!token,
      hasToken: !!token
    };
    return result;
  } catch (error) {
    console.error('Backend: Error checking auth status:', error);
    return { 
      isAuthenticated: false,
      hasToken: false
    };
  }
});

// Get user information
resolver.define('getUserInfo', async () => {
  try {
    const token = await storage.get(GITHUB_TOKEN_KEY);
    return {
      hasToken: !!token,
      isAuthenticated: !!token
    };
  } catch (error) {
    console.error('Error getting user info:', error);
    return {
      hasToken: false,
      isAuthenticated: false
    };
  }
});

// Clear GitHub token (logout)
resolver.define('clearGitHubToken', async () => {
  try {
    await storage.delete(GITHUB_TOKEN_KEY);
    return { success: true, message: 'Token cleared successfully' };
  } catch (error) {
    console.error('Error clearing GitHub token:', error);
    throw new Error('Failed to clear token: ' + error.message);
  }
});

export const handler = resolver.getDefinitions();
