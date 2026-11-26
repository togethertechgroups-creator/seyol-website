'use client';

import React from 'react';
import { AdminDynamicCms } from './AdminDynamicCms';

interface AdminWebsiteManagerProps {
  onNotify?: (msg: string) => void;
}

export const AdminWebsiteManager: React.FC<AdminWebsiteManagerProps> = ({ onNotify }) => {
  return <AdminDynamicCms onNotify={onNotify} />;
};

export default AdminWebsiteManager;
