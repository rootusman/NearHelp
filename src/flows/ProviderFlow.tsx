import React from 'react';
import {Alert} from 'react-native';
import {TabKey} from '../components/BottomTabBar';
import {Job} from '../data/providerData';
import {Chats} from '../hooks/useChats';
import {DraftStore} from '../hooks/useDraftState';
import {ProviderAccount} from '../hooks/useProviderAccount';
import {Navigation, Route, Stage} from '../navigation/routes';
import JobsScreen from '../screens/JobsScreen';
import LeadDetailsScreen from '../screens/LeadDetailsScreen';
import LeadsScreen from '../screens/LeadsScreen';
import ProviderAreasScreen from '../screens/ProviderAreasScreen';
import ProviderHoursScreen from '../screens/ProviderHoursScreen';
import ProviderIdentityScreen from '../screens/ProviderIdentityScreen';
import ProviderServicesScreen from '../screens/ProviderServicesScreen';
import ProviderStatusScreen from '../screens/ProviderStatusScreen';
import QuoteSentScreen from '../screens/QuoteSentScreen';
import RatingsScreen from '../screens/RatingsScreen';
import SendQuoteScreen from '../screens/SendQuoteScreen';

type Props = {
  route: Route;
  previous?: Route;
  nav: Navigation;
  account: ProviderAccount;
  chats: Chats;
  chatUnread: boolean;
  drafts: DraftStore;
  editing: boolean; // a setup step that was opened from Settings
  onBack: () => void;
  onTabPress: (tab: TabKey) => void;
  onFinishSetup: () => void;
};

/** Every screen that only providers see. */
const ProviderFlow = ({
  route,
  previous,
  nav,
  account,
  chats,
  chatUnread,
  drafts,
  editing,
  onBack,
  onTabPress,
  onFinishSetup,
}: Props): React.JSX.Element | null => {
  const {setup} = account;
  const lead = account.leads.find(l => l.id === route.leadId);
  const toLeads = () => nav.reset([{stage: 'leads'}]);

  const nextStep = (stage: Stage) => {
    if (editing) {
      nav.goBack();
    } else {
      nav.push(stage);
    }
  };

  const openJobChat = (job: Job) => {
    const chatId = `job:${job.id}`;
    chats.ensure(
      {
        id: chatId,
        side: 'provider',
        name: job.customer,
        topic: job.title,
        phone: job.phone,
      },
      `Hello! Thanks for taking the job "${job.title}". Please message me here if you need anything.`,
    );
    nav.push('chat', {chatId});
  };

  switch (route.stage) {
    // ---------- Setup, steps 1 to 4 ----------
    case 'providerServices':
      return (
        <ProviderServicesScreen
          initialCategoryId={setup.categoryId}
          initialSkills={setup.skills}
          editing={editing}
          onBack={onBack}
          onSkip={() => nav.push('providerAreas')}
          onNext={data => {
            account.saveSetup(data);
            nextStep('providerAreas');
          }}
        />
      );

    case 'providerAreas':
      return (
        <ProviderAreasScreen
          initialAreas={setup.areas}
          editing={editing}
          onBack={onBack}
          onSkip={() => nav.push('providerHours')}
          onNext={areas => {
            account.saveSetup({areas});
            nextStep('providerHours');
          }}
        />
      );

    case 'providerHours':
      return (
        <ProviderHoursScreen
          initialHours={setup.hours}
          initialEmergency={setup.emergencyCalls}
          editing={editing}
          onBack={onBack}
          onSkip={() => nav.push('providerIdentity')}
          onNext={data => {
            account.saveSetup(data);
            nextStep('providerIdentity');
          }}
        />
      );

    case 'providerIdentity': {
      const fromStatus = previous?.stage === 'providerStatus';
      return (
        <ProviderIdentityScreen
          onBack={onBack}
          onSkip={fromStatus ? nav.goBack : onFinishSetup}
          onSubmit={documents => {
            account.submitDocuments(documents);
            if (fromStatus) {
              nav.goBack();
            } else {
              nav.replace('providerStatus');
            }
          }}
        />
      );
    }

    case 'providerStatus':
      return (
        <ProviderStatusScreen
          status={account.verification}
          submittedAt={account.submittedAt}
          onBack={onBack}
          onUpload={() => {
            drafts.clear('provider.identity.');
            nav.push('providerIdentity');
          }}
          onStartJobs={() => {
            // Simulates the approval. TODO: your API decides this.
            account.setVerification('verified');
            onFinishSetup();
          }}
          onSupport={() =>
            // TODO: open your support page or email here
            Alert.alert('Contact support', 'Support will be connected later.')
          }
          onHome={onFinishSetup}
        />
      );

    // ---------- Leads and quotes ----------
    case 'leads':
      return (
        <LeadsScreen
          leads={account.leads}
          available={account.available}
          verification={account.verification}
          chatUnread={chatUnread}
          onAvailableChange={account.setAvailable}
          onVerification={() => nav.push('providerStatus')}
          onLeadPress={item => nav.push('leadDetails', {leadId: item.id})}
          onQuote={item => nav.push('sendQuote', {leadId: item.id})}
          onTabPress={onTabPress}
        />
      );

    case 'leadDetails':
      return lead ? (
        <LeadDetailsScreen
          lead={lead}
          chatUnread={chatUnread}
          onBack={onBack}
          onQuote={() => nav.push('sendQuote', {leadId: lead.id})}
          onNotInterested={() => {
            account.patchLead(lead.id, {status: 'closed'});
            toLeads();
          }}
          onLeads={toLeads}
          onJobs={() => onTabPress('jobs')}
          onTabPress={onTabPress}
        />
      ) : null;

    case 'sendQuote':
      return lead ? (
        <SendQuoteScreen
          lead={lead}
          onBack={onBack}
          onSend={quote => {
            account.sendQuote(lead, quote);
            drafts.clear(`quote.${lead.id}.`);
            nav.reset([
              {stage: 'leads'},
              {stage: 'quoteSent', leadId: lead.id},
            ]);
          }}
        />
      ) : null;

    case 'quoteSent':
      return lead?.quote ? (
        <QuoteSentScreen
          lead={lead}
          quote={lead.quote}
          chatUnread={chatUnread}
          onBack={onBack}
          onViewQuote={() => nav.replace('leadDetails', {leadId: lead.id})}
          onLeads={toLeads}
          onTabPress={onTabPress}
        />
      ) : null;

    // ---------- Jobs and reviews ----------
    case 'jobs':
      return (
        <JobsScreen
          jobs={account.jobs}
          chatUnread={chatUnread}
          onBack={onBack}
          onChat={openJobChat}
          onComplete={job => account.completeJob(job.id)}
          onTabPress={onTabPress}
        />
      );

    case 'ratings':
      return (
        <RatingsScreen
          chatUnread={chatUnread}
          onBack={onBack}
          onTabPress={onTabPress}
        />
      );

    default:
      return null;
  }
};

export default ProviderFlow;
