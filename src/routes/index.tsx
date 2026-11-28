
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom';

import { AppLayout } from '@/layouts/AppLayout';

import { LoginPage } from '@/pages/LoginPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { DietFoodPage } from '@/pages/DietFood';
import { ProfilePage } from '@/pages/ProfilePage';
import { MetricsPage } from '@/pages/MetricsPage';
import { MealHistoryPage } from '@/pages/MealHistoryPage';
import { SettingsPage } from '@/pages/SettingsPage';

import { ProtectedRoute } from './ProtectRoute';

export function Router() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >

          <Route
            path="/"
            element={
              <DashboardPage drawerId="main-drawer" />
            }
          />

          <Route
            path="/profile"
            element={<ProfilePage />}
          />

          <Route
            path="/foods"
            element={<DietFoodPage />}
          />

          <Route
            path="/stats"
            element={<MetricsPage />}
          />

          <Route
            path="/meals"
            element={<MealHistoryPage />}
          />

          <Route
            path="/settings"
            element={<SettingsPage />}
          />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}
