import type { IHub } from '~/types/IHub';

/**
 * Admin hub list (all hubs including inactive, with article counts).
 */
export const useAdminHubs = () => {
    const { data: hubs, pending, error, refresh } = useAuthenticatedFetch<IHub[]>(
        'admin-hubs-list',
        '/admin/hub/list',
        {
            method: 'GET',
            transform: (data) => Array.isArray(data) ? data : [],
        }
    );

    return { data: hubs, pending, error, refresh };
};

/**
 * Admin single hub by id (with article count).
 */
export const useAdminHub = (hubId: string | number) => {
    const { data: hub, pending, error, refresh } = useAuthenticatedFetch<IHub>(
        `admin-hub-${hubId}`,
        `/admin/hub/${hubId}`,
        {
            method: 'GET',
            transform: (data) => data || null,
        }
    );

    return { data: hub, pending, error, refresh };
};