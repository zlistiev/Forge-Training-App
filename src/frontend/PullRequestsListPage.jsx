import React, { useState } from 'react';
import { Text, Button, Heading, SectionMessage } from '@forge/react';
import { invoke } from '@forge/bridge';

// Hello World Page Component
const PullRequestsListPage = () => {
  const [message, setMessage] = useState('Hello, World!');
  const [isLoading, setIsLoading] = useState(false);

  const handleGetMessage = async () => {
    setIsLoading(true);
    try {
      const response = await invoke('getText');
      setMessage(response);
    } catch (err) {
      setMessage('Error loading message');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Heading size="large">Pull Requests List Page test</Heading>
      <Text>This is a simple hello world page to demonstrate Forge admin page functionality.</Text>
      
      <SectionMessage appearance="info" title="Welcome">
        {message}
      </SectionMessage>

      <Button
        onClick={handleGetMessage}
        disabled={isLoading}
      >
        {isLoading ? 'Loading...' : 'Get Pull Requests List Message'}
      </Button>

      <Text>This page demonstrates the pull requests list.</Text>
    </>
  );
};

export default PullRequestsListPage;
