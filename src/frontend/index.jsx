import React, { useEffect, useState, useRef } from 'react';
import ForgeReconciler, { Text } from '@forge/react';
import { view } from '@forge/bridge';
import TokenConfigPage from './TokenConfigPage';
import PullRequestsListPage from './PullRequestsListPage';

// Main App Component with Proper Forge Routing
const App = () => {
  const [currentRoute, setCurrentRoute] = useState('token-config');
  const [historyState, setHistoryState] = useState(null);
  const [navigator, setNavigator] = useState(null);
  const historyCleanupRef = useRef(null);

  useEffect(() => {
    // Use Forge's view.createHistory() API for proper routing
    const initializeRouting = async () => {
      try {
        // Create history using Forge's view API
        const history = await view.createHistory();
        setNavigator(history);

        // Set initial state
        setHistoryState({
          action: history.action,
          location: history.location,
        });

        // Extract route from the current location
        const currentPath = history.location.pathname;
        const route = currentPath.split('/').pop() || 'token-config';
        setCurrentRoute(route);

        // Listen for history changes
        const unsubscribe = await history.listen((location, action) => {
          setHistoryState({ action, location });
          
          // Extract route from new location
          const newRoute = location.pathname.split('/').pop() || 'token-config';
          setCurrentRoute(newRoute);
        });

        // Store cleanup function
        historyCleanupRef.current = unsubscribe;
        
      } catch (error) {
        // Fallback to default route
        setCurrentRoute('token-config');
      }
    };

    initializeRouting();

    // Cleanup on unmount
    return () => {
      if (historyCleanupRef.current) {
        historyCleanupRef.current();
      }
    };
  }, []);

  // Handle page unload
  useEffect(() => {
    const handleUnload = () => {
      if (historyCleanupRef.current) {
        historyCleanupRef.current();
      }
    };

    window.addEventListener('unload', handleUnload);
    return () => {
      window.removeEventListener('unload', handleUnload);
    };
  }, []);

  const renderCurrentPage = () => {
    switch (currentRoute) {
      case 'token-config':
        return <TokenConfigPage />;
      case 'pull-requests-list':
        return <PullRequestsListPage />;
      default:
        return <TokenConfigPage />;
    }
  };

  // Show loading while initializing
  if (!navigator || !historyState) {
    return <Text>Loading...</Text>;
  }

  return (
    <>
      {renderCurrentPage()}
    </>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);