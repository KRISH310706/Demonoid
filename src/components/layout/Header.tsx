import { useAuth } from '@/contexts/AuthContext'
import { useTheme } from '@/contexts/ThemeContext'
import { MobileSidebar } from './MobileSidebar'
import { Button } from '@/components/ui/button'
import { LogOut, User, Sun, Moon } from 'lucide-react'

export default function Header() {
  const { logout, currentUser } = useAuth()
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-2 sm:gap-x-4 border-b border-border bg-card/50 backdrop-blur-sm px-3 sm:px-6">
      {/* Mobile Menu */}
      <MobileSidebar />

      <div className="flex flex-1 gap-x-2 sm:gap-x-4 self-stretch lg:gap-x-6">
        <div className="flex flex-1 items-center">
          <h2 className="text-base sm:text-lg font-semibold text-foreground truncate">
            Welcome back, Admin
          </h2>
        </div>
        <div className="flex items-center gap-x-2 sm:gap-x-4">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="text-muted-foreground hover:text-foreground"
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>

          {/* User Info - Hide on very small screens */}
          <div className="hidden sm:flex items-center gap-2 text-xs sm:text-sm">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground truncate max-w-xs">{currentUser?.email}</span>
          </div>

          {/* Logout Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={logout}
            className="text-muted-foreground hover:text-destructive"
          >
            <LogOut className="h-4 w-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
