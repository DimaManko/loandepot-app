import { Navigate, useParams } from 'react-router-dom';

import ModuleSection from '@/components/module/ModuleSection';
import ErrorMessage from '@/components/ui/ErrorMessage';
import Loader from '@/components/ui/Loader';
import { useGetModuleByIdQuery, useGetModulesQuery } from '@/store/services/api';

export function ModulesPage() {
  const { modulesId } = useParams();

  const modulesQuery = useGetModulesQuery();
  const moduleQuery = useGetModuleByIdQuery(`module-${modulesId}`);

  const isLoading = modulesQuery.isLoading || moduleQuery.isLoading;
  const isError = modulesQuery.isError || moduleQuery.isError;

  const handleRetry = () => {
    modulesQuery.refetch();
    moduleQuery.refetch();
  };

  if (isLoading) {
    return <Loader fullScreen />;
  }

  if (moduleQuery.error?.status === 404) {
    return <Navigate to="/modules/1" replace />;
  }

  if (isError) {
    return <ErrorMessage onRetry={handleRetry} fullScreen />;
  }

  if (!moduleQuery.data) {
    return <ErrorMessage message={`Не удалось найти модуль ${modulesId}`} fullScreen />;
  }

  return <ModuleSection module={moduleQuery.data} modules={modulesQuery.data} />;
}
