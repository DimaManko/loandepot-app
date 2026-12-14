import { Navigate, useParams } from 'react-router-dom';

import ModuleSection from '@/components/module/ModuleSection';
import ErrorMessage from '@/components/ui/ErrorMessage';
import Loader from '@/components/ui/Loader';
import { useGetModuleByIdQuery, useGetModulesQuery } from '@/store/services/api';

export function ModulesPage() {
  const { modulesId } = useParams();

  const modulesQuery = useGetModulesQuery();
  const moduleQuery = useGetModuleByIdQuery(`module-${modulesId}`);

  const handleModuleRetry = () => {
    moduleQuery.refetch();
  };

  const handleModulesRetry = () => {
    modulesQuery.refetch();
  };

  if (moduleQuery.isLoading) {
    return <Loader fullScreen />;
  }

  if (moduleQuery.error?.status === 404) {
    return <Navigate to="/modules/1" replace />;
  }

  if (moduleQuery.isError) {
    return <ErrorMessage onRetry={handleModuleRetry} fullScreen />;
  }

  if (!moduleQuery.data) {
    return <ErrorMessage message={`Не удалось найти модуль ${modulesId}`} fullScreen />;
  }

  return (
    <ModuleSection
      module={moduleQuery.data}
      modules={modulesQuery.data}
      isModulesLoading={modulesQuery.isLoading}
      isModulesError={modulesQuery.isError}
      onModulesRetry={handleModulesRetry}
      key={modulesId}
    />
  );
}
