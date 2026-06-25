import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  ShirtIcon,
  ShoppingCart,
  BarChart3,
  FileText,
  Package,
  Settings,
  ShieldCheck,
  Menu,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const navigation = [
  { name: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { name: 'Jersey Management', to: '/jerseys', icon: ShirtIcon },
  { name: 'Sales', to: '/sales', icon: ShoppingCart },
  { name: 'Analytics', to: '/analytics', icon: BarChart3 },
  { name: 'Reports', to: '/reports', icon: FileText },
  { name: 'Restock', to: '/restock', icon: Package },
  { name: 'Settings', to: '/settings', icon: Settings },
]

export function MobileSidebar() {
  const [isOpen, setIsOpen] = useState(false)

  const handleNavClick = () => {
    setIsOpen(false)
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden text-muted-foreground hover:text-foreground z-50"
      >
        {isOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <Menu className="h-5 w-5" />
        )}
      </Button>

      {/* Mobile Sidebar */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setIsOpen(false)}
          />

          {/* Sidebar */}
          <div className="fixed left-0 top-16 z-40 h-[calc(100vh-64px)] w-64 bg-card border-r border-border overflow-y-auto lg:hidden shadow-lg">
            <div className="flex flex-col gap-y-5 p-6 pb-4">
              {/* Logo */}
              <div className="flex h-16 shrink-0 items-center justify-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center glow-border">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-foreground">DEMONOID</h1>
                  <p className="text-xs text-muted-foreground">Make Your Own Rules</p>
                </div>
              </div>

              {/* Navigation */}
              <nav className="flex flex-1 flex-col">
                <ul role="list" className="flex flex-1 flex-col gap-y-2">
                  {navigation.map((item) => (
                    <li key={item.name}>
                      <NavLink
                        to={item.to}
                        onClick={handleNavClick}
                        className={({ isActive }) =>
                          cn(
                            'group flex gap-x-3 rounded-md p-3 text-sm leading-6 font-semibold transition-all',
                            isActive
                              ? 'bg-primary text-black'
                              : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                          )
                        }
                      >
                        <item.icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                        {item.name}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Footer */}
              <div className="text-center text-xs text-muted-foreground border-t border-border pt-4">
                <p>© 2026 DEMONOID</p>
                <p className="mt-1">All rights reserved</p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}
