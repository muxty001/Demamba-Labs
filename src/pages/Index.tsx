
import React from 'react';
import { AppProvider } from '@/contexts/AppContext';
import AppLayout from '@/features/app-layout';

const Index: React.FC = () => {
  return (
    <AppProvider>
      <AppLayout/>
    </AppProvider>
  );
};

export default Index;
