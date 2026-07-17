import { ThemeProvider } from '@/context/ThemeProvider';
import { AppRoutes } from '@/routes/AppRoutes';

/** Root component: wires global providers around the route tree. */
export default function App() {
  return (
    <ThemeProvider>
      <AppRoutes />
    </ThemeProvider>
  );
}
