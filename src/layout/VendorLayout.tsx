import React from 'react';
import { Outlet } from 'react-router-dom';
import VendorSidebar from './VendorSidebar';

const VendorLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-background">
      <VendorSidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
};

export default VendorLayout;
