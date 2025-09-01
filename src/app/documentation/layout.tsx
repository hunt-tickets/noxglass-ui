"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import dynamic from 'next/dynamic';

const ThemeToggle = dynamic(() => import('@/components/ui/ThemeToggle').then(mod => ({ default: mod.ThemeToggle })), {
  ssr: false,
  loading: () => (
    <div className="p-2 rounded-lg bg-surface-elevated border border-border-primary/20 w-10 h-10 flex items-center justify-center">
      <div className="w-4 h-4 bg-text-secondary/20 rounded animate-pulse"></div>
    </div>
  )
});

const navigation = [
  // Pages
  { name: 'Introduction', href: '/documentation', section: 'pages' },
  { name: 'Design System', href: '/documentation/design-system', section: 'pages' },
  
  // Components
  { name: 'Button', href: '/documentation/button', section: 'components' },
  { name: 'Badge', href: '/documentation/badge', section: 'components' },
  { name: 'Input', href: '/documentation/input', section: 'components' },
  { name: 'Card', href: '/documentation/card', section: 'components' },
];

const navigationSections = {
  pages: { title: 'Pages', items: navigation.filter(item => item.section === 'pages') },
  components: { title: 'Components', items: navigation.filter(item => item.section === 'components') },
};

export default function DocumentationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-surface-primary">
      {/* Sidebar */}
      <div className="w-64 bg-surface-secondary border-r border-border-primary">
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-interactive-primary to-chart-3 flex items-center justify-center">
                <span className="text-white font-bold text-sm">H</span>
              </div>
              <div className="font-bold text-text-primary">Hunt Design</div>
            </div>
            
            {/* Theme Toggle */}
            <ThemeToggle />
          </div>
          
          <nav className="space-y-6">
            {Object.entries(navigationSections).map(([sectionKey, section]) => (
              <div key={sectionKey}>
                <h3 className="text-xs font-semibold text-text-tertiary uppercase tracking-wider mb-3">
                  {section.title}
                </h3>
                <div className="space-y-1">
                  {section.items.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-interactive-primary text-text-inverse'
                            : 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated'
                        }`}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <main className="max-w-4xl mx-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
}