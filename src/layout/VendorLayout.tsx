import React from 'react';
import { Outlet } from 'react-router-dom';
import VendorSidebar from './VendorSidebar';
import VendorHeader from './VendorHeader';

const VendorLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-background">
      <VendorSidebar />
      <div className="flex-1 flex flex-col overflow-x-hidden">
        <VendorHeader />
        <main className="flex-1 p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default VendorLayout;
