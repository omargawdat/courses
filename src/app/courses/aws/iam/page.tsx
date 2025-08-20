import CourseLayout from '@/components/CourseLayout';

export default function IAMPage() {
  return (
    <CourseLayout backUrl="/courses/aws" backText="Back to AWS Course">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">AWS Identity and Access Management (IAM)</h1>

          <h2 className="text-3xl font-semibold text-gray-900 mb-4 mt-8">What is IAM?</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            AWS Identity and Access Management (IAM) is a web service that helps you securely control access to AWS resources. 
            It enables you to manage users, groups, and permissions in your AWS account.
          </p>

          <h2 className="text-3xl font-semibold text-gray-900 mb-4 mt-8">Core Concepts</h2>

          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Users</h3>
              <p className="text-gray-700">Individual people or entities that can access your AWS account. Each user has unique security credentials.</p>
            </div>

            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Groups</h3>
              <p className="text-gray-700">Collections of users that share common permissions. Instead of attaching policies to individual users, you can attach them to groups.</p>
            </div>

            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Roles</h3>
              <p className="text-gray-700">An AWS identity with permission policies that determine what the identity can and cannot do in AWS. Unlike users, roles are not associated with a specific person.</p>
            </div>

            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Policies</h3>
              <p className="text-gray-700">Documents that define permissions. They specify what actions are allowed or denied on what resources.</p>
            </div>
          </div>

          <h2 className="text-3xl font-semibold text-gray-900 mb-4 mt-8">IAM Best Practices</h2>

          <ol className="list-decimal pl-6 space-y-4">
            <li>
              <strong className="text-gray-900">Follow the principle of least privilege</strong>
              <ul className="list-disc pl-6 mt-2 text-gray-700 space-y-1">
                <li>Grant only the permissions required to perform a task</li>
                <li>Regularly review and remove unnecessary permissions</li>
              </ul>
            </li>
            <li>
              <strong className="text-gray-900">Use groups to manage permissions</strong>
              <ul className="list-disc pl-6 mt-2 text-gray-700 space-y-1">
                <li>Create groups based on job functions</li>
                <li>Assign users to appropriate groups</li>
              </ul>
            </li>
            <li>
              <strong className="text-gray-900">Enable multi-factor authentication (MFA)</strong>
              <ul className="list-disc pl-6 mt-2 text-gray-700 space-y-1">
                <li>Add an extra layer of security</li>
                <li>Require for privileged users and operations</li>
              </ul>
            </li>
            <li>
              <strong className="text-gray-900">Use roles for applications and services</strong>
              <ul className="list-disc pl-6 mt-2 text-gray-700 space-y-1">
                <li>Don't embed access keys in applications</li>
                <li>Use IAM roles for EC2 instances and other AWS services</li>
              </ul>
            </li>
            <li>
              <strong className="text-gray-900">Rotate access keys regularly</strong>
              <ul className="list-disc pl-6 mt-2 text-gray-700 space-y-1">
                <li>Change access keys periodically</li>
                <li>Use temporary credentials when possible</li>
              </ul>
            </li>
          </ol>

          <h2 className="text-3xl font-semibold text-gray-900 mb-4 mt-8">Policy Structure</h2>
          <p className="text-gray-700 mb-4">IAM policies are written in JSON format and contain:</p>

          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto mb-4">
{`{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:PutObject"
      ],
      "Resource": "arn:aws:s3:::my-bucket/*"
    }
  ]
}`}
          </pre>

          <h3 className="text-2xl font-semibold text-gray-900 mb-3 mt-6">Key Elements:</h3>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li><strong>Version</strong>: Policy language version</li>
            <li><strong>Statement</strong>: One or more individual statements</li>
            <li><strong>Effect</strong>: Allow or Deny</li>
            <li><strong>Action</strong>: The action(s) that the policy allows or denies</li>
            <li><strong>Resource</strong>: The resource(s) that the actions apply to</li>
          </ul>

          <h2 className="text-3xl font-semibold text-gray-900 mb-4 mt-8">Hands-on Examples</h2>

          <h3 className="text-2xl font-semibold text-gray-900 mb-3 mt-6">Creating a Read-Only S3 User</h3>

          <div className="space-y-4">
            <div>
              <p className="text-gray-700 mb-2"><strong>1. Create the user</strong></p>
              <pre className="bg-gray-900 text-gray-100 p-3 rounded text-sm overflow-x-auto">
aws iam create-user --user-name s3-readonly-user
              </pre>
            </div>

            <div>
              <p className="text-gray-700 mb-2"><strong>2. Create the policy</strong></p>
              <pre className="bg-gray-900 text-gray-100 p-3 rounded text-sm overflow-x-auto">
{`{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::my-bucket",
        "arn:aws:s3:::my-bucket/*"
      ]
    }
  ]
}`}
              </pre>
            </div>

            <div>
              <p className="text-gray-700 mb-2"><strong>3. Attach the policy</strong></p>
              <pre className="bg-gray-900 text-gray-100 p-3 rounded text-sm overflow-x-auto">
aws iam attach-user-policy --user-name s3-readonly-user --policy-arn arn:aws:iam::account:policy/S3ReadOnlyPolicy
              </pre>
            </div>
          </div>

          <h2 className="text-3xl font-semibold text-gray-900 mb-4 mt-8">Security Considerations</h2>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Never share access keys</li>
            <li>Use temporary credentials when possible</li>
            <li>Monitor unused credentials</li>
            <li>Implement strong password policies</li>
            <li>Enable CloudTrail for auditing</li>
          </ul>

          <h2 className="text-3xl font-semibold text-gray-900 mb-4 mt-8">Next Steps</h2>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Practice creating users and groups</li>
            <li>Experiment with different policy combinations</li>
            <li>Learn about IAM roles and cross-account access</li>
            <li>Explore AWS managed policies</li>
          </ul>

    </CourseLayout>
  );
}