import React, { useEffect, useState } from 'react';
import { Text, Button, Heading, SectionMessage } from '@forge/react';
import { invoke } from '@forge/bridge';

// Token Configuration Page Component
const TokenConfigPage = () => {
  const [token, setToken] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    console.log('TokenConfigPage: useEffect triggered');
    const loadCurrentToken = async () => {
      try {
        const status = await invoke('checkAuthStatus');
        if (status.hasToken) {
          setToken('***configured***');
        } else {
        }
      } catch (err) {
        console.error('TokenConfigPage: Error loading current token status:', err);
      }
    };
    loadCurrentToken();
  }, []);

  const handleSaveToken = async () => {
    if (!token.trim()) {
      setError('Please enter a GitHub API token');
      return;
    }

    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      const result = await invoke('saveGitHubToken', { token: token.trim() });
      setSuccess('Token saved successfully!');
      setToken('***configured***');
    } catch (err) {
      console.error('TokenConfigPage: Error saving token:', err);
      setError('Failed to save token. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearToken = async () => {
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      await invoke('clearGitHubToken');
      setSuccess('Token cleared successfully!');
      setToken('');
    } catch (err) {
      console.error('Error clearing token:', err);
      setError('Failed to clear token. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Heading size="large">Token Configuration</Heading>
      <Text>Configure your GitHub API token to enable integration features.</Text>
      
      <Text>Current Status: {token ? 'Token configured' : 'No token configured'}</Text>
      
      <Button
        onClick={() => {
          const newToken = prompt('Enter your GitHub API token:', '');
          if (newToken !== null) {
            setToken(newToken);
          }
        }}
      >
        Enter GitHub Token
      </Button>

      {error && (
        <SectionMessage appearance="error" title="Error">
          {error}
        </SectionMessage>
      )}

      {success && (
        <SectionMessage appearance="success" title="Success">
          {success}
        </SectionMessage>
      )}

      <Button
        onClick={handleSaveToken}
        disabled={isLoading || !token.trim()}
      >
        {isLoading ? 'Saving...' : 'Save Token'}
      </Button>

      {token && (
        <Button
          onClick={handleClearToken}
          disabled={isLoading}
        >
          Clear Token
        </Button>
      )}
    </>
  );
};

export default TokenConfigPage;
