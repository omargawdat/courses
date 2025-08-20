import { ReactNode } from 'react';

interface CourseLayoutProps {
  children: ReactNode;
  showBackButton?: boolean;
  backUrl?: string;
  backText?: string;
}

export default function CourseLayout({ 
  children, 
  showBackButton = true, 
  backUrl = "/", 
  backText = "Back to Courses" 
}: CourseLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {children}
          
          {showBackButton && (
            <div className="mt-8 pt-6 border-t border-gray-200">
              <a 
                href={backUrl} 
                className="inline-flex items-center text-blue-600 hover:text-blue-800"
              >
                ← {backText}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}