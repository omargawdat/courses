import CourseLayout from '@/components/CourseLayout';
import CourseSection from '@/components/CourseSection';
import { awsCourse } from '@/data/courses';

export default function AWSCoursePage() {
  return (
    <CourseLayout>
      <h1 className="text-4xl font-bold text-gray-900 mb-6">{awsCourse.title}</h1>
      
      <p className="text-gray-700 mb-6 leading-relaxed">
        {awsCourse.description}
      </p>

      <h2 className="text-3xl font-semibold text-gray-900 mb-4 mt-8">Course Structure</h2>
      <div className="space-y-6">
        {awsCourse.sections.map((section, index) => (
          <CourseSection key={section.id} section={section} index={index} />
        ))}
      </div>

      <h2 className="text-3xl font-semibold text-gray-900 mb-4 mt-8">Prerequisites</h2>
      <ul className="list-disc pl-6 text-gray-700 space-y-2">
        {awsCourse.prerequisites.map((prerequisite, index) => (
          <li key={index}>{prerequisite}</li>
        ))}
      </ul>

      <h2 className="text-3xl font-semibold text-gray-900 mb-4 mt-8">Learning Approach</h2>
      <p className="text-gray-700 mb-4">Each topic includes:</p>
      <ul className="list-disc pl-6 text-gray-700 space-y-2">
        {awsCourse.learningApproach.map((approach, index) => (
          <li key={index} dangerouslySetInnerHTML={{ __html: approach.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
        ))}
      </ul>

      <h2 className="text-3xl font-semibold text-gray-900 mb-4 mt-8">Getting Started</h2>
      <p className="text-gray-700 mb-4">
        Begin with{" "}
        <a href="/courses/aws/iam" className="text-blue-600 hover:text-blue-800 underline">
          IAM (Identity and Access Management)
        </a>{" "}
        to understand how to securely access and manage AWS resources.
      </p>
    </CourseLayout>
  );
}