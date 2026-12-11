import {useCallback, useState} from 'react';
import {
  createJobs,
  createLeads,
  DayHours,
  DEFAULT_HOURS,
  Job,
  Lead,
  Quote,
} from '../data/providerData';
import {SKILLS} from '../data/providers';
import {PhotoItem} from './usePhotoUploads';
import {useTimers} from './useTimers';

/** How long the mock customer takes to accept a quote. */
export const ACCEPT_DELAY = 8000;

export type Verification = 'none' | 'review' | 'verified';

export type ProviderSetup = {
  categoryId: string;
  skills: string[];
  areas: string[];
  hours: DayHours[];
  emergencyCalls: boolean;
};

const createSetup = (): ProviderSetup => ({
  categoryId: 'plumber',
  skills: SKILLS.plumber.slice(0, 2),
  areas: ['DHA Phase 2', 'Sector F-7', 'Sector G-11'],
  hours: DEFAULT_HOURS,
  emergencyCalls: true,
});

export type IdentityDocuments = {
  front: PhotoItem[];
  back: PhotoItem[];
  certificate: PhotoItem[];
};

/** Everything on the provider side, kept in memory. TODO: replace with your API. */
export const useProviderAccount = () => {
  const [setup, setSetup] = useState(createSetup);
  const [onboarded, setOnboarded] = useState(false);
  const [verification, setVerification] = useState<Verification>('none');
  const [submittedAt, setSubmittedAt] = useState(0);
  const [available, setAvailable] = useState(true);
  const [leads, setLeads] = useState<Lead[]>(() => createLeads('plumber'));
  const [jobs, setJobs] = useState<Job[]>(() => createJobs('plumber'));
  const {later, clear} = useTimers();

  const saveSetup = useCallback(
    (changes: Partial<ProviderSetup>) => {
      const next = changes.categoryId;
      if (next && next !== setup.categoryId) {
        // A different trade gets different leads
        clear();
        setLeads(createLeads(next));
        setJobs(createJobs(next));
      }
      setSetup(prev => ({...prev, ...changes}));
    },
    [clear, setup.categoryId],
  );

  const submitDocuments = useCallback((_documents: IdentityDocuments) => {
    // TODO: send the documents to your API
    setVerification('review');
    setSubmittedAt(Date.now());
  }, []);

  const patchLead = useCallback(
    (id: string, changes: Partial<Lead>) =>
      setLeads(prev => prev.map(l => (l.id === id ? {...l, ...changes} : l))),
    [],
  );

  const sendQuote = useCallback(
    (lead: Lead, quote: Omit<Quote, 'accepted'>) => {
      patchLead(lead.id, {
        status: 'responded',
        offersSent: lead.offersSent + 1,
        quote: {...quote, accepted: false},
      });

      // Pretends that the customer accepts after a few seconds
      later(() => {
        patchLead(lead.id, {quote: {...quote, accepted: true}});
        const job: Job = {
          id: `job-${lead.id}`,
          customer: lead.customer,
          customerNote: 'New client',
          title: lead.title,
          price: quote.price,
          address: lead.area,
          schedule: quote.availability,
          status: 'upcoming',
          phone: '+92 300 0000007',
        };
        setJobs(prev => [job, ...prev]);
      }, ACCEPT_DELAY);
    },
    [later, patchLead],
  );

  const completeJob = useCallback(
    (id: string) =>
      setJobs(prev =>
        prev.map(j =>
          j.id === id
            ? {...j, status: 'completed', schedule: 'Completed today'}
            : j,
        ),
      ),
    [],
  );

  const reset = useCallback(() => {
    clear();
    setSetup(createSetup());
    setOnboarded(false);
    setVerification('none');
    setAvailable(true);
    setLeads(createLeads('plumber'));
    setJobs(createJobs('plumber'));
  }, [clear]);

  return {
    setup,
    onboarded,
    verification,
    submittedAt,
    available,
    leads,
    jobs,
    saveSetup,
    setOnboarded,
    setVerification,
    submitDocuments,
    setAvailable,
    patchLead,
    sendQuote,
    completeJob,
    reset,
  };
};

export type ProviderAccount = ReturnType<typeof useProviderAccount>;
