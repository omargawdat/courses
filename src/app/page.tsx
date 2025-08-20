import CourseCard from '@/components/CourseCard';
import { courses } from '@/data/courses';

export default function Home() {

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Professional Development
            <span className="block text-blue-600">Learning Hub</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Master cutting-edge technologies and advance your career with our comprehensive, 
            hands-on course collection designed for modern professionals.
          </p>
        </header>

        <main>
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Available Courses</h2>
            <p className="text-gray-600">Choose from our curated selection of professional development courses</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
              />
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="inline-flex items-center px-6 py-3 border border-gray-300 rounded-lg bg-white shadow-sm">
              <svg className="w-5 h-5 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <span className="text-gray-600">More courses coming soon</span>
            </div>
          </div>
        </main>

        <footer className="mt-20 pt-8 border-t border-gray-200 text-center text-gray-500">
          <p>&copy; 2024 Learning Hub. Designed for professional growth and development.</p>
        </footer>
      </div>
    </div>
  );
}
