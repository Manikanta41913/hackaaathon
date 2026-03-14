'use client';

import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function RoleSelect() {
  const router = useRouter();

  const handleRoleSelect = (role) => {
    // Store role temporarily and redirect to login
    localStorage.setItem('selectedRole', role);
    router.push(`/login?role=${role}`);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-4xl p-6">
        <h1 className="mb-8 text-center text-3xl font-bold">Library Management System</h1>
        <p className="mb-8 text-center text-gray-600">Select your role to continue</p>
        
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="cursor-pointer transition-shadow hover:shadow-lg" onClick={() => handleRoleSelect('student')}>
            <CardHeader>
              <CardTitle className="text-center text-2xl">👨‍🎓 Student</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center text-gray-600">
                Browse books, check availability, and manage your borrowed books
              </p>
              <Button className="mt-4 w-full" size="lg">
                Continue as Student
              </Button>
            </CardContent>
          </Card>

          <Card className="cursor-pointer transition-shadow hover:shadow-lg" onClick={() => handleRoleSelect('admin')}>
            <CardHeader>
              <CardTitle className="text-center text-2xl">👨‍💼 Admin</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center text-gray-600">
                Manage users, view borrowed books, and handle library operations
              </p>
              <Button className="mt-4 w-full" size="lg">
                Continue as Admin
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
