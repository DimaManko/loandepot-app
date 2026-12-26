import { Navigate, useNavigate, useParams } from 'react-router-dom';

import { AppShell } from '@/components/layout/AppShell';
import { SideNav } from '@/components/layout/SideNav';
import ModuleSection from '@/components/module/ModuleSection';
import ErrorMessage from '@/components/ui/ErrorMessage';
import Loader from '@/components/ui/Loader';
import { useGetModuleByIdQuery, useGetModulesQuery } from '@/store/services/api';

export function ModulesPage() {
  const { modulesId } = useParams();
  const navigate = useNavigate();

  const modulesQuery = useGetModulesQuery();
  const moduleQuery = useGetModuleByIdQuery(`module-${modulesId}`);

  const handleModuleRetry = () => {
    moduleQuery.refetch();
  };

  const handleModulesRetry = () => {
    modulesQuery.refetch();
  };

  const handleNextClick = () => {
    const modules = modulesQuery.data;
    const currentModule = moduleQuery.currentData;

    if (!modules || !currentModule) {
      return;
    }

    const lastModuleIndex = modules.length;
    const nextIndexModule = currentModule.index === lastModuleIndex ? 1 : currentModule.index + 1;

    navigate(`/modules/${nextIndexModule}`);
  };

  const displayModule = moduleQuery.currentData ?? moduleQuery.data;
  const sideNavNumber = displayModule?.number ?? modulesId;

  if (!moduleQuery.data && !moduleQuery.isError) {
    return <Loader fullScreen />;
  }

  if (moduleQuery.error?.status === 404 && modulesId !== '1') {
    return <Navigate to="/modules/1" replace />;
  }

  if (moduleQuery.isError) {
    return <ErrorMessage onRetry={handleModuleRetry} fullScreen />;
  }

  if (!displayModule) {
    return <ErrorMessage message={`Не удалось найти модуль ${modulesId}`} fullScreen />;
  }

  return (
    <AppShell
      variant="flex"
      sidebar={
        <SideNav
          variant="flex"
          label={`Module #${sideNavNumber}`}
          number={sideNavNumber}
          onNextClick={handleNextClick}
        />
      }
    >
      <ModuleSection
        module={displayModule}
        modules={modulesQuery.data}
        isModulesLoading={modulesQuery.isLoading}
        isModulesError={modulesQuery.isError}
        onModulesRetry={handleModulesRetry}
      />
    </AppShell>
  );
}
