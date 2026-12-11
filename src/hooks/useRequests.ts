import {useCallback, useState} from 'react';
import {
  ActiveRequest,
  createOffers,
  createSampleRequests,
} from '../data/homeData';
import {createSampleNotices, Notice} from '../data/notices';
import {useTimers} from './useTimers';

/** How long the mock providers take to answer a new request. */
export const OFFERS_DELAY = 6000;

/**
 * The customer's requests and notifications, kept in memory.
 * TODO: replace with your API.
 */
export const useRequests = () => {
  const [requests, setRequests] = useState(createSampleRequests);
  const [notices, setNotices] = useState(createSampleNotices);
  const {later, clear} = useTimers();

  const patch = useCallback(
    (id: string, changes: Partial<ActiveRequest>) =>
      setRequests(prev =>
        prev.map(r => (r.id === id ? {...r, ...changes} : r)),
      ),
    [],
  );

  // Pretends that nearby providers reply after a few seconds.
  // A cancelled request gets no offers (and no notification).
  const deliverOffers = useCallback((request: ActiveRequest) => {
    const offers = createOffers(request.categoryId, request.budget, request.id);
    const notice: Notice = {
      id: `offers-${request.id}-${Date.now()}`,
      kind: 'offer',
      icon: 'tag',
      title: 'Offers Received',
      text: `${offers.length} providers sent a quote for "${request.title}".`,
      createdAt: Date.now(),
      unread: true,
      action: {label: 'View offers', type: 'request', requestId: request.id},
    };
    setRequests(prev =>
      prev.map(r =>
        r.id === request.id && r.status === 'active' ? {...r, offers} : r,
      ),
    );
    setNotices(prev => [notice, ...prev]);
  }, []);

  const create = useCallback(
    (request: ActiveRequest) => {
      setRequests(prev => [request, ...prev]);
      later(() => deliverOffers(request), OFFERS_DELAY);
    },
    [deliverOffers, later],
  );

  const repost = useCallback(
    (request: ActiveRequest) => {
      const reposted: ActiveRequest = {
        ...request,
        status: 'active',
        createdAt: Date.now(),
        schedule: 'As soon as possible',
        offers: [],
      };
      patch(request.id, reposted);
      later(() => deliverOffers(reposted), OFFERS_DELAY);
    },
    [deliverOffers, later, patch],
  );

  const readNotices = useCallback(
    (id?: string) =>
      setNotices(prev =>
        prev.map(n => (!id || n.id === id ? {...n, unread: false} : n)),
      ),
    [],
  );

  const reset = useCallback(() => {
    clear();
    setRequests(createSampleRequests());
    setNotices(createSampleNotices());
  }, [clear]);

  // Notices about a request that was cancelled meanwhile are left out
  const visibleNotices = notices.filter(n => {
    const request = requests.find(r => r.id === n.action?.requestId);
    return !request || request.status !== 'cancelled';
  });

  return {
    requests,
    notices: visibleNotices,
    patch,
    create,
    repost,
    readNotices,
    reset,
  };
};
