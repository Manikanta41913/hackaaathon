'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar';
import BooksManagement from '@/components/admin/BooksManagement';
import StudentsManagement from '@/components/admin/StudentsManagement';

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('books');
  const [username, setUsername] = useState('Admin');

  useEffect(() => {
    // Check if user is admin
    const userRole = localStorage.getItem('userRole');
    const storedUsername = localStorage.getItem('username');
    
    if (userRole !== 'admin') {
      router.push('/role-select');
      return;
    }
    
    if (storedUsername) {
      setUsername(storedUsername);
    }
  }, [router]);

  const handleSignOut = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    localStorage.removeItem('username');
    router.push('/role-select');
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        username={username}
        onSignOut={handleSignOut}
      />
      
      <div className="flex-1">
        {activeTab === 'books' && <BooksManagement />}
        {activeTab === 'students' && <StudentsManagement />}
      </div>
    </div>
  );
}
