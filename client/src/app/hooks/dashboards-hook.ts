import { useCallback, useEffect, useState } from 'react';
import { getDashboardNames } from '../services/dashboards';

export const useGetDashboards = () => {
  const [dashboards, setDashboards] = useState<string[]>([]);

  const requestDashboards = useCallback(() => {
    let ignore = false;
    getDashboardNames()
      .then((data) => {
        if (!ignore) {
          setDashboards(data);
        }
      })
    return () => {
      ignore = true;
    }
  }, []);

  useEffect(() => {
    requestDashboards();
  }, [requestDashboards]);

  return { requestDashboards, dashboards, setDashboards };
}
