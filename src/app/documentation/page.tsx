export default function IntroductionPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          Hunt Design System
        </h1>
        <p className="text-lg text-text-secondary">
          Official branding and component library for Hunt Tickets ecosystem.
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-text-primary mb-3">
            Overview
          </h2>
          <p className="text-text-secondary leading-relaxed">
            This design system provides AI agents, developers, and designers with all the components and guidelines needed to create consistent Hunt Tickets experiences.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-text-primary mb-3">
            Installation
          </h2>
          <div className="bg-surface-secondary rounded-lg p-4">
            <code className="text-sm font-mono text-text-primary">
              npm install @hunt/design-system
            </code>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-text-primary mb-3">
            Usage
          </h2>
          <div className="bg-surface-secondary rounded-lg p-4">
            <pre className="text-sm font-mono text-text-primary">
{`import { Button, Badge } from '@hunt/design-system';

function App() {
  return (
    <div>
      <Button variant="primary">Get Started</Button>
      <Badge variant="success">Active</Badge>
    </div>
  );
}`}
            </pre>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-text-primary mb-3">
            Components
          </h2>
          <ul className="space-y-2 text-text-secondary">
            <li>• <strong>Button</strong> - Interactive buttons with multiple variants</li>
            <li>• <strong>Badge</strong> - Status indicators and labels</li>
            <li>• <strong>Input</strong> - Form inputs with validation states</li>
            <li>• <strong>Card</strong> - Content containers and layouts</li>
          </ul>
        </div>
      </div>
    </div>
  );
}