import { Icons } from '@/components/icons';
import { Toaster } from '@/components/ui/toaster';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import { type NavigationProps, SidebarNav } from './sidebar-nav';
import { useSettings } from '@/hooks/use-settings';
import { ErrorBoundary } from '@/components/error-boundary';
import { useAuth } from '@/context/auth-context';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

const AppLayout = () => {
  const { data: settings, isLoading: isSettingsLoading } = useSettings();
  const { logout } = useAuth();
  const location = useLocation();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [logoutFromAllDevices, setLogoutFromAllDevices] = useState(false);

  const handleLogout = async () => {
    try {
      await logout(logoutFromAllDevices);
      setShowLogoutDialog(false);
      setLogoutFromAllDevices(false);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const navigation: NavigationProps = {
    primary: [
      {
        icon: <Icons.Dashboard className="h-5 w-5" />,
        title: 'Dashboard',
        href: '/dashboard',
      },
      {
        icon: <Icons.Holdings className="h-5 w-5" />,
        title: 'Holdings',
        href: '/holdings',
      },
      {
        icon: <Icons.Performance className="h-5 w-5" />,
        title: 'Performance',
        href: '/performance',
      },
      {
        icon: <Icons.Income className="h-5 w-5" />,
        title: 'Income',
        href: '/income',
      },
      {
        icon: <Icons.Activity className="h-5 w-5" />,
        title: 'Activities',
        href: '/activities',
      },
      {
        icon: <Icons.Settings className="h-5 w-5" />,
        title: 'Settings',
        href: '/settings/general',
      },
    ],
    secondary: [
      {
        icon: <Icons.LogOut className="h-5 w-5" />,
        title: 'Logout',
        href: '#',
        onClick: () => setShowLogoutDialog(true),
      },
    ],
  };

  if (isSettingsLoading) {
    return null;
  }

  // Redirect to onboarding if not completed, unless already there
  if (!settings?.onboardingCompleted && location.pathname !== '/onboarding') {
    return <Navigate to="/onboarding" />;
  }

  return (
    <>
      <div className="flex min-h-screen bg-background">
        <SidebarNav navigation={navigation} />
        <div className="relative flex h-screen w-full overflow-auto">
          <ErrorBoundary>
            <main className="flex w-full flex-1 flex-col">
              <div data-tauri-drag-region="true" className="draggable h-6 w-full"></div>
              <div className="flex-1 overflow-auto">
                <Outlet />
              </div>
            </main>
          </ErrorBoundary>
        </div>
        <Toaster />
        {/* <TailwindIndicator /> */}
      </div>

      <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Logout</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to logout? You will need to log in again to access your account.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex items-center space-x-2 py-4">
            <Checkbox
              id="logout-all-devices"
              checked={logoutFromAllDevices}
              onCheckedChange={(checked) => setLogoutFromAllDevices(checked as boolean)}
            />
            <Label htmlFor="logout-all-devices" className="text-sm">
              Logout from all devices
            </Label>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleLogout}>
              Logout
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export { AppLayout };
