import { CourseSection as CourseSectionType } from '@/types/course';

interface CourseSectionProps {
  section: CourseSectionType;
  index: number;
}

export default function CourseSection({ section, index }: CourseSectionProps) {
  const isAvailable = section.status === 'available';
  const borderColor = isAvailable ? 'border-blue-500' : 'border-gray-300';
  
  return (
    <div className={`border-l-4 ${borderColor} pl-4`}>
      <h3 className="text-2xl font-semibold text-gray-900 mb-2">
        {index + 1}. {section.title}
      </h3>
      <p className="text-gray-700 mb-2">{section.description}</p>
      
      {isAvailable && section.href ? (
        <a href={section.href} className="text-blue-600 hover:text-blue-800 underline">
          → Learn More
        </a>
      ) : (
        <span className="text-gray-500 italic">(Coming Soon)</span>
      )}
    </div>
  );
}