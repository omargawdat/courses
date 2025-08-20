import { Course, CourseContent } from '@/types/course';

export const courses: Course[] = [
  {
    id: 'aws',
    title: "AWS Cloud Fundamentals",
    description: "Master the core concepts of Amazon Web Services including EC2, S3, Lambda, and cloud architecture patterns.",
    icon: "☁️",
    lessons: 25,
    href: "/courses/aws",
    progress: 0
  }
];

export const awsCourse: CourseContent = {
  id: 'aws',
  title: 'AWS Course',
  description: 'Welcome to the comprehensive AWS (Amazon Web Services) course. This course is designed to take you from beginner to advanced levels in cloud computing with AWS.',
  prerequisites: [
    'Basic understanding of cloud computing concepts',
    'Familiarity with command line interfaces',
    'Basic networking knowledge'
  ],
  learningApproach: [
    'Theoretical concepts - Understanding the service and its use cases',
    'Hands-on examples - Practical implementation and configuration',
    'Best practices - Industry standards and AWS recommendations',
    'Real-world scenarios - Common use cases and solutions'
  ],
  sections: [
    {
      id: 'iam',
      title: 'Identity and Access Management (IAM)',
      description: 'Learn how to securely manage access to AWS services and resources.',
      status: 'available',
      href: '/courses/aws/iam'
    },
    {
      id: 'compute',
      title: 'Compute Services',
      description: 'EC2 (Elastic Compute Cloud), Lambda (Serverless Computing), ECS (Elastic Container Service)',
      status: 'coming-soon'
    },
    {
      id: 'storage',
      title: 'Storage Services',
      description: 'S3 (Simple Storage Service), EBS (Elastic Block Store), EFS (Elastic File System)',
      status: 'coming-soon'
    },
    {
      id: 'networking',
      title: 'Networking',
      description: 'VPC (Virtual Private Cloud), Route 53 (DNS Service), CloudFront (Content Delivery Network)',
      status: 'coming-soon'
    },
    {
      id: 'databases',
      title: 'Databases',
      description: 'RDS (Relational Database Service), DynamoDB (NoSQL Database), ElastiCache (In-Memory Caching)',
      status: 'coming-soon'
    },
    {
      id: 'security',
      title: 'Security and Compliance',
      description: 'CloudTrail (Audit Logging), CloudWatch (Monitoring), AWS Config (Configuration Management)',
      status: 'coming-soon'
    },
    {
      id: 'devops',
      title: 'DevOps and CI/CD',
      description: 'CodeCommit, CodeBuild, CodeDeploy, CloudFormation (Infrastructure as Code), AWS CDK (Cloud Development Kit)',
      status: 'coming-soon'
    }
  ]
};