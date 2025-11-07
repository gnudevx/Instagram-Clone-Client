import { Navigate, Route, Routes } from 'react-router-dom';
import privateRoutes from './routeConfig/privateRoutes';
import publicRoutes from './routeConfig/publicRoutes';
import { RouteWrapper } from './guards/RouteWrapper';
import { Suspense } from 'react';
import { Toaster } from 'sonner';

export const AppRouter = () => {
  return (
    <>
      <Toaster position="top-right" richColors />
      <Suspense fallback={<div>Loading....</div>}>
        <Routes>
          {publicRoutes.map(({ path, element, guard }) => (
            <Route
              key={path}
              path={path}
              element={<RouteWrapper element={element} guard={guard} />}
            />
          ))}

          {privateRoutes.map(({ path, element, guard, children }) => (
            // <Route
            //   key={path}
            //   path={path}
            //   element={<RouteWrapper element={element} guard={guard} />}
            // />
            <Route
              key={path}
              path={path}
              element={<RouteWrapper element={element} guard={guard} />}
            >
              {children &&
                children.map((child) => (
                  <Route
                    key={child.path}
                    path={child.path}
                    element={<RouteWrapper element={child.element} guard={guard} />}
                  />
                ))}
            </Route>
          ))}
          <Route path="/profile/*" element={<Navigate to="/profile" replace />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
};
