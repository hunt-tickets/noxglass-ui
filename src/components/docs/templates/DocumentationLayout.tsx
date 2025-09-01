"use client"

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  description?: string;
  children?: NavigationItem[];
}

export interface DocumentationLayoutProps {
  children: React.ReactNode;
  title: string;
  description: string;
  navigation: NavigationItem[];
}

export const DocumentationLayout: React.FC<DocumentationLayoutProps> = ({
  children,
  title,
  description,
  navigation
}) => {
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;
  const isParentActive = (item: NavigationItem) => {
    if (isActive(item.href)) return true;
    if (item.children) {
      return item.children.some(child => isActive(child.href));
    }
    return false;
  };

  return (
    <div className="min-h-screen bg-surface-primary">
      {/* Header */}
      <header className="border-b border-border-primary bg-surface-primary/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/documentation" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-interactive-primary to-chart-3 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">H</span>
                </div>
                <span className="font-bold text-text-primary">Hunt Design System</span>
              </Link>
            </div>
            
            {/* Breadcrumbs */}
            <div className="flex items-center space-x-2 text-sm text-text-secondary">
              <Link href="/documentation" className="hover:text-text-primary transition-colors">
                Documentation
              </Link>
              <span>/</span>
              <span className="text-text-primary font-medium">{title}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <nav className="space-y-1">
                {navigation.map((item) => (
                  <div key={item.id} className="space-y-1">
                    <Link
                      href={item.href}
                      className={`
                        flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-normal
                        ${isParentActive(item)
                          ? 'bg-interactive-primary/10 text-interactive-primary border-l-2 border-interactive-primary'
                          : 'text-text-secondary hover:text-text-primary hover:bg-interactive-hover'
                        }
                      `}
                    >
                      {item.label}
                    </Link>
                    
                    {/* Sub-navigation */}
                    {item.children && isParentActive(item) && (
                      <div className="ml-4 space-y-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.id}
                            href={child.href}
                            className={`
                              block px-3 py-1.5 text-sm rounded-lg transition-all duration-normal
                              ${isActive(child.href)
                                ? 'bg-interactive-primary/10 text-interactive-primary font-medium'
                                : 'text-text-tertiary hover:text-text-primary hover:bg-interactive-hover'
                              }
                            `}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="space-y-6">
              {/* Page Header */}
              <div className="space-y-4">
                <h1 className="text-3xl font-bold text-text-primary">{title}</h1>
                <p className="text-lg text-text-secondary leading-relaxed">
                  {description}
                </p>
              </div>

              {/* Content */}
              <div className="space-y-8">
                {children}
              </div>

              {/* Footer */}
              <footer className="pt-12 border-t border-border-primary">
                <div className="text-center space-y-4">
                  <div className="flex items-center justify-center gap-2 text-text-secondary">
                    <div className="w-6 h-6 rounded bg-gradient-to-br from-interactive-primary to-chart-3 flex items-center justify-center">
                      <span className="text-white font-bold text-xs">H</span>
                    </div>
                    <span className="text-sm">Hunt Tickets Design System</span>
                  </div>
                  <p className="text-sm text-text-tertiary">
                    Official branding and design guidelines for the Hunt ecosystem
                  </p>
                </div>
              </footer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};