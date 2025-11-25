import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  TrendingUp,
  CreditCard,
  Zap,
  Users,
} from 'lucide-react';

export default function Sidebar() {
  const location = useLocation();

  const links = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/my-impact', icon: TrendingUp, label: 'My Impact' },
    { to: '/account', icon: User, label: 'Account' },
    { to: '/billing', icon: CreditCard, label: 'Billing' },
    { to: '/integrations', icon: Zap, label: 'Integrations' },
    { to: '/team', icon: Users, label: 'Team' },
  ];

  return (
    <aside className="hidden md:block w-64 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
      <nav className="space-y-1 px-3 py-6" aria-label="Main navigation">
        {links.map((link) => {
          const Icon = link.icon;
          // treat a link as active if the current path equals or starts with the link path
          const isActive =
            location.pathname === link.to || location.pathname.startsWith(`${link.to}/`);

          return (
            <Link
              key={link.to}
              to={link.to}
              aria-current={isActive ? 'page' : undefined}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800'
              }`}
            >
              <span
                className={`inline-flex items-center justify-center w-8 h-8 rounded-md ${
                  isActive ? 'bg-white/20' : 'bg-transparent'
                }`}
                aria-hidden="true"
              >
                <Icon className="w-5 h-5" />
              </span>

              <span className="text-sm font-medium">{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
