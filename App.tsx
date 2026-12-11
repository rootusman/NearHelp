import React, {useCallback, useEffect, useRef, useState} from 'react';
import {Alert, BackHandler, Platform, StyleSheet} from 'react-native';
import {
  initialWindowMetrics,
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';
import AcceptOfferSheet from './src/components/AcceptOfferSheet';
import {TabKey} from './src/components/BottomTabBar';
import CancelRequestSheet from './src/components/CancelRequestSheet';
import {COLORS} from './src/constants/colors';
import {Area} from './src/data/areas';
import {ActiveRequest, Offer} from './src/data/homeData';
import {NEED_CATEGORIES} from './src/data/needData';
import {Notice} from './src/data/notices';
import {getProvider} from './src/data/providers';
import ProviderFlow from './src/flows/ProviderFlow';
import {useChats} from './src/hooks/useChats';
import {createDraftStore, DraftContext} from './src/hooks/useDraftState';
import {PhotoItem} from './src/hooks/usePhotoUploads';
import {useProviderAccount} from './src/hooks/useProviderAccount';
import {useRequests} from './src/hooks/useRequests';
import {Stage} from './src/navigation/routes';
import {useRouteStack} from './src/navigation/useRouteStack';
import AreaSelectScreen from './src/screens/AreaSelectScreen';
import AuthScreen from './src/screens/AuthScreen';
import BookingScreen from './src/screens/BookingScreen';
import ChatListScreen from './src/screens/ChatListScreen';
import ChatScreen from './src/screens/ChatScreen';
import EmailVerifyScreen from './src/screens/EmailVerifyScreen';
import HomeScreen from './src/screens/HomeScreen';
import InboxScreen from './src/screens/InboxScreen';
import LoginScreen, {LoginMethod} from './src/screens/LoginScreen';
import NeedCategoryScreen, {
  NeedSelection,
} from './src/screens/NeedCategoryScreen';
import NeedPhotosScreen from './src/screens/NeedPhotosScreen';
import NeedPostedScreen from './src/screens/NeedPostedScreen';
import NeedProblemScreen, {ProblemData} from './src/screens/NeedProblemScreen';
import NeedReviewScreen, {
  getBudgetText,
  getScheduleText,
} from './src/screens/NeedReviewScreen';
import NeedUrgencyScreen, {UrgencyData} from './src/screens/NeedUrgencyScreen';
import NotificationScreen from './src/screens/NotificationScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import OtpScreen from './src/screens/OtpScreen';
import ProfileScreen, {ProfileData} from './src/screens/ProfileScreen';
import ProviderProfileScreen from './src/screens/ProviderProfileScreen';
import RequestDetailsScreen from './src/screens/RequestDetailsScreen';
import RequestExpiredScreen from './src/screens/RequestExpiredScreen';
import RequestsScreen from './src/screens/RequestsScreen';
import ResetPasswordScreen from './src/screens/ResetPasswordScreen';
import ReviewServiceScreen from './src/screens/ReviewServiceScreen';
import RoleSelectScreen, {UserRole} from './src/screens/RoleSelectScreen';
import SettingsScreen, {SettingsTarget} from './src/screens/SettingsScreen';
import SplashScreen from './src/screens/SplashScreen';
import {formatRupees} from './src/utils/budget';
import {toISODate} from './src/utils/dates';
import {getFirstName} from './src/utils/name';
import {NotificationPermissionResult} from './src/utils/notifications';
import {pickFromGallery} from './src/utils/photoPicker';
import {createReferenceId} from './src/utils/reference';
import {getServiceName} from './src/utils/serviceNames';

const SETTINGS_STAGES: Partial<Record<SettingsTarget, Stage>> = {
  profile: 'editProfile',
  ratings: 'ratings',
  verification: 'providerStatus',
  services: 'providerServices',
  coverage: 'providerAreas',
  hours: 'providerHours',
};

// These pages have no design yet
const SETTINGS_LABELS: Partial<Record<SettingsTarget, string>> = {
  addresses: 'Saved addresses',
  language: 'Language',
  privacy: 'Privacy & permissions',
  help: 'Help center & FAQs',
  terms: 'Terms of service',
};

const TAB_STAGES: Record<TabKey, Stage> = {
  home: 'home',
  leads: 'leads',
  requests: 'requests',
  jobs: 'jobs',
  chat: 'chats',
  profile: 'settings',
};

/** The remembered values of each screen that can be opened to edit something. */
const DRAFT_KEYS: Partial<Record<Stage, string>> = {
  need: 'need.category.',
  needProblem: 'need.problem.',
  needPhotos: 'need.photos',
  needUrgency: 'need.urgency.',
  area: 'area.',
  editProfile: 'editProfile.',
  providerServices: 'provider.services.',
  providerAreas: 'provider.areas',
  providerHours: 'provider.hours.',
};

const SIGN_UP_DRAFTS = ['auth.', 'login.', 'role', 'area.', 'profile.'];

const wait = (ms: number) =>
  new Promise<void>(resolve => setTimeout(() => resolve(), ms));

function App(): React.JSX.Element {
  const {nav, route, previous} = useRouteStack({stage: 'splash'});
  const [drafts] = useState(createDraftStore);

  // Account
  const [loginMethod, setLoginMethod] = useState<LoginMethod>('email');
  const [otpTarget, setOtpTarget] = useState('');
  const [otpError, setOtpError] = useState<string | null>(null);
  const [otpNext, setOtpNext] = useState<'role' | 'home'>('role');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('seeker');
  const [area, setArea] = useState<Area | null>(null);
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [notifStatus, setNotifStatus] = useState<
    NotificationPermissionResult | 'skipped' | null
  >(null);

  // "Post a need" flow
  const [needStart, setNeedStart] = useState<string | undefined>(undefined);
  const [need, setNeed] = useState<NeedSelection | null>(null); // step 1
  const [problem, setProblem] = useState<ProblemData | null>(null); // step 2
  const [needPhotos, setNeedPhotos] = useState<PhotoItem[]>([]); // step 3
  const [urgencyData, setUrgencyData] = useState<UrgencyData | null>(null); // step 4

  // Mock back end
  const market = useRequests();
  const chats = useChats();
  const account = useProviderAccount();

  // Bottom sheets
  const [accepting, setAccepting] = useState<{
    requestId: string;
    offerId: string;
  } | null>(null);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const isProvider = role === 'provider';
  const sideChats = chats.chats.filter(
    c => c.side === (isProvider ? 'provider' : 'customer'),
  );
  const chatUnread = sideChats.some(c => c.unread);

  const findRequest = (id?: string) => market.requests.find(r => r.id === id);
  const findOffer = (request?: ActiveRequest, id?: string) =>
    request?.offers.find(o => o.id === id);

  // ---------- Going back ----------

  // True while one step is open just to change it. Next returns to where the
  // person came from, and Back leaves without saving.
  const editing =
    previous?.stage === 'needReview' ||
    (route.stage === 'need' && previous?.stage === 'needProblem') ||
    (previous?.stage === 'settings' &&
      (route.stage === 'editProfile' || (isProvider && account.onboarded)));

  const busy = useRef(false); // a request to the (mock) API is running

  const runBusy = async (action: () => Promise<void>) => {
    busy.current = true;
    try {
      await action();
    } finally {
      busy.current = false;
    }
  };

  /**
   * Used by every header Back and by the phone's back button.
   * Returns false when there is nothing to go back to.
   */
  const handleBack = (): boolean => {
    if (busy.current) {
      return true;
    }
    if (route.stage === 'needPosted') {
      nav.reset([{stage: 'home'}]); // not back into the finished form
      return true;
    }
    if (!previous) {
      return false;
    }
    const draftKey = DRAFT_KEYS[route.stage];
    if (editing && draftKey) {
      drafts.clear(draftKey);
    }
    nav.goBack();
    return true;
  };

  const latestBack = useRef(handleBack);
  useEffect(() => {
    latestBack.current = handleBack;
  });
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () =>
      latestBack.current(),
    );
    return () => subscription.remove();
  }, []);

  // ---------- Getting into the app ----------

  const toOnboarding = useCallback(() => nav.replace('onboarding'), [nav]);
  const clearOtpError = useCallback(() => setOtpError(null), []);

  const toHome = () => {
    drafts.clear(...SIGN_UP_DRAFTS);
    setRole('seeker');
    nav.reset([{stage: 'home'}]);
  };

  const toProviderHome = () => {
    drafts.clear(...SIGN_UP_DRAFTS);
    setRole('provider');
    account.setOnboarded(true);
    nav.reset([{stage: 'leads'}]);
  };

  const sendOtp = (
    payload: {value: string; dial: string},
    next: 'role' | 'home',
  ) => {
    // TODO: call your "send OTP" API here
    setOtpTarget(`${payload.dial} ••••• ${payload.value.slice(-4)}`);
    setOtpError(null);
    setOtpNext(next);
    nav.push('otp');
  };

  const pickProfilePhoto = async () => {
    const outcome = await pickFromGallery(1);
    if (outcome.photos.length > 0) {
      setPhotoUri(outcome.photos[0].uri);
    } else if (outcome.error || outcome.rejected > 0) {
      Alert.alert(
        'Could not add the photo',
        outcome.error ?? 'Use JPG, PNG or HEIC under 10 MB.',
      );
    }
  };

  // ---------- Post a need ----------

  const clearNeed = () => {
    drafts.clear('need.');
    setNeedStart(undefined);
    setNeed(null);
    setProblem(null);
    setNeedPhotos([]);
    setUrgencyData(null);
  };

  /** Continues an unfinished request, unless another category was tapped. */
  const startNeed = (categoryId?: string) => {
    const current =
      drafts.get('need.category.id') ?? need?.categoryId ?? needStart;
    if (categoryId && categoryId !== current) {
      clearNeed();
      setNeedStart(categoryId);
    }
    nav.push('need');
  };

  const handleSearch = (query: string) => {
    const text = query.toLowerCase();
    if (!text) {
      Alert.alert('Search', 'Type something first.');
      return;
    }
    const match = NEED_CATEGORIES.find(category =>
      [
        category.label,
        category.heading,
        category.providers,
        ...category.issues.map(i => `${i.title} ${i.description}`),
      ].some(value => value.toLowerCase().includes(text)),
    );
    if (match) {
      startNeed(match.id);
      return;
    }
    Alert.alert(
      'No matching service',
      `Nothing found for "${query}". Try a service like "plumber" or "cleaning".`,
    );
  };

  /** Goes to the next step, or back to where an edit was started. */
  const nextNeedStep = (stage: Stage) => {
    if (editing) {
      nav.goBack();
    } else {
      nav.push(stage);
    }
  };

  const saveProblem = (data: ProblemData) => {
    // The urgent switch (step 2) and the urgency cards (step 4) are the same
    // choice, so a change here also changes step 4.
    if (problem && problem.urgent !== data.urgent) {
      const urgency = data.urgent ? 'emergency' : 'flexible';
      drafts.set('need.urgency.urgency', urgency);
      if (data.urgent) {
        drafts.set('need.urgency.when', 'today');
      }
      const today = {when: 'today' as const, dateISO: toISODate(new Date())};
      setUrgencyData(
        prev => prev && {...prev, urgency, ...(data.urgent ? today : null)},
      );
    }
    setProblem(data);
    nextNeedStep('needPhotos');
  };

  const saveUrgency = (data: UrgencyData) => {
    const urgent = data.urgency === 'emergency';
    drafts.set('need.problem.urgent', urgent);
    setProblem(prev => prev && {...prev, urgent});
    setUrgencyData(data);
    nextNeedStep('needReview');
  };

  const submitNeed = () =>
    runBusy(async () => {
      if (!need || !problem || !urgencyData) {
        return;
      }
      // TODO: call your "create request" API here (send the data and the
      // photos). It should return the real reference ID.
      await wait(1000);

      const id = `request-${Date.now()}`;
      market.create({
        id,
        categoryId: need.categoryId,
        category: need.categoryLabel,
        title: need.issueTitle,
        description: problem.description,
        reference: createReferenceId(),
        createdAt: Date.now(),
        areaName: area?.name ?? 'Your area',
        address: area?.pinLabel ?? 'Location not set',
        budget: getBudgetText(urgencyData),
        emergency: urgencyData.urgency === 'emergency',
        schedule: getScheduleText(urgencyData),
        photoUris: needPhotos.map(p => p.uri),
        offers: [],
        status: 'active',
      });
      clearNeed();
      nav.reset([{stage: 'home'}, {stage: 'needPosted', requestId: id}]);
    });

  // ---------- Tabs and settings ----------

  const handleTabPress = (tab: TabKey) => {
    const home: Stage = isProvider ? 'leads' : 'home';
    const stage = TAB_STAGES[tab];
    nav.reset(stage === home ? [{stage}] : [{stage: home}, {stage}]);
  };

  const handleSettingsNavigate = (target: SettingsTarget) => {
    if (target === 'switchMode') {
      if (isProvider) {
        toHome();
      } else if (account.onboarded) {
        toProviderHome();
      } else {
        nav.push('providerServices');
      }
      return;
    }
    const stage = SETTINGS_STAGES[target];
    if (stage) {
      nav.push(stage);
      return;
    }
    // TODO: open the real pages here
    Alert.alert(
      SETTINGS_LABELS[target] ?? 'Settings',
      'This page will be connected later.',
    );
  };

  const handleLogout = () => {
    // TODO: clear the saved session / token with your API
    clearNeed();
    drafts.clear(''); // everything
    setRole('seeker');
    setArea(null);
    setProfile(null);
    setPhotoUri(null);
    setNotifStatus(null);
    setEmail('');
    market.reset();
    chats.reset();
    account.reset();
    nav.reset([{stage: 'onboarding'}, {stage: 'auth'}, {stage: 'login'}]);
  };

  // ---------- Requests, offers and chat ----------

  const openRequest = (request: ActiveRequest) =>
    nav.push('requestDetails', {requestId: request.id});

  const openOfferChat = (request: ActiveRequest, offer: Offer) => {
    const chatId = `offer:${offer.id}`;
    const greeting = profile ? `Hello ${getFirstName(profile.name)}!` : 'Hello!';
    chats.ensure(
      {
        id: chatId,
        side: 'customer',
        name: getProvider(offer.providerId).name,
        topic: `${request.reference} • ${request.title}`,
        requestId: request.id,
        offerId: offer.id,
      },
      `${greeting} I saw your request "${request.title}" and I can help. ${offer.availability}.`,
    );
    nav.push('chat', {chatId});
  };

  const handleNotice = (notice: Notice) => {
    market.readNotices(notice.id);
    const request = findRequest(notice.action?.requestId);
    if (!request) {
      return;
    }
    const offer =
      findOffer(request, request.acceptedOfferId) ?? request.offers[0];
    if (notice.action?.type === 'chat' && offer) {
      openOfferChat(request, offer);
    } else if (notice.action?.type === 'review' && !request.rating) {
      nav.push('review', {requestId: request.id});
    } else {
      openRequest(request);
    }
  };

  const confirmOffer = () => {
    if (!accepting) {
      return;
    }
    // TODO: call your "accept offer" API here
    const {requestId, offerId} = accepting;
    market.patch(requestId, {status: 'inProgress', acceptedOfferId: offerId});
    setAccepting(null);
    nav.reset([
      {stage: 'home'},
      {stage: 'requests'},
      {stage: 'requestDetails', requestId},
      {stage: 'booking', requestId},
    ]);
  };

  const cancelRequest = (id: string) => {
    // TODO: call your "cancel request" API here (with the reason)
    market.patch(id, {status: 'cancelled'});
    setCancellingId(null);
    nav.reset([{stage: 'home'}, {stage: 'requests'}]);
  };

  // ---------- Screens ----------

  const renderHome = () => (
    <HomeScreen
      name={profile?.name ?? 'there'}
      areaName={area?.name ?? 'Your area'}
      requests={market.requests.filter(
        r => r.status !== 'completed' && r.status !== 'cancelled',
      )}
      hasUnread={market.notices.some(n => n.unread)}
      chatUnread={chatUnread}
      onTabPress={handleTabPress}
      onBellPress={() => nav.push('inbox')}
      onSearch={handleSearch}
      onLearnMore={() =>
        Alert.alert(
          'Vetted Local Specialists',
          'Every provider is background checked and insured before joining NearHelp.',
        )
      }
      onServicePress={service => {
        if (service.isMore) {
          Alert.alert('More services', 'More categories will be added soon.');
          return;
        }
        startNeed(service.id);
      }}
      onRequestPress={openRequest}
      onPostNeed={() => startNeed()}
    />
  );

  const renderScreen = (): React.JSX.Element => {
    const request = findRequest(route.requestId);

    switch (route.stage) {
      case 'splash':
        return <SplashScreen onFinish={toOnboarding} />;

      case 'onboarding':
        return <OnboardingScreen onFinish={() => nav.push('auth')} />;

      // ---------- Sign up ----------
      case 'auth':
        return (
          <AuthScreen
            onBack={handleBack}
            onSkip={toHome}
            onSubmit={payload => {
              if (payload.method === 'phone') {
                sendOtp(payload, 'role'); // new user: continue to the setup
              } else {
                // TODO: call your "create account" API here
                setEmail(payload.value);
                nav.push('emailVerify');
              }
            }}
            onLogin={() => nav.push('login')}
          />
        );

      // ---------- Log in ----------
      case 'login':
        return (
          <LoginScreen
            initialMethod={loginMethod}
            initialEmail={email}
            onBack={handleBack}
            onSkip={toHome}
            onSignUp={handleBack} // sign up is always the screen before this one
            onForgotPassword={typed => {
              setLoginMethod('email');
              setEmail(typed);
              nav.push('reset');
            }}
            onGoogle={() =>
              // TODO: connect Google sign-in
              Alert.alert('Google', 'Google sign-in will be connected later.')
            }
            onApple={() =>
              // TODO: connect Apple sign-in
              Alert.alert('Apple', 'Apple sign-in will be connected later.')
            }
            onSubmit={async payload => {
              setLoginMethod(payload.method);
              if (payload.method === 'phone') {
                sendOtp(payload, 'home'); // returning user: skip the setup
                return;
              }
              // TODO: call your "log in" API here. Simulated for now.
              setEmail(payload.value);
              await runBusy(() => wait(700));
              // On a wrong password, return the message instead:
              // return 'Incorrect email or password';
              toHome();
            }}
          />
        );

      // ---------- OTP (shared by sign up and log in) ----------
      case 'otp': {
        const finishOtp = () =>
          otpNext === 'role' ? nav.replace('role') : toHome();
        return (
          <OtpScreen
            target={otpTarget}
            onBack={handleBack}
            onSkip={finishOtp}
            onChangeNumber={handleBack}
            errorMessage={otpError}
            onClearError={clearOtpError}
            onVerify={code => {
              // TEMPORARY TEST: only 123456 is accepted.
              // Replace with your real "verify OTP" API call.
              if (code !== '123456') {
                setOtpError('Wrong code, try again');
                return;
              }
              setOtpError(null);
              finishOtp();
            }}
            onResend={() => {
              // TODO: call your "resend OTP" API here
              console.log('Resend OTP');
            }}
          />
        );
      }

      case 'emailVerify':
        return (
          <EmailVerifyScreen
            email={email}
            onBack={handleBack}
            onSkip={() => nav.replace('role')} // TEMPORARY: later this happens when the email link is verified
            onChangeEmail={handleBack}
            onResend={() => {
              // TODO: call your "resend verification email" API here
              console.log('Resend verification email');
            }}
          />
        );

      // ---------- Reset password (opened from Log in) ----------
      case 'reset':
        return (
          <ResetPasswordScreen
            initialEmail={email}
            onBack={handleBack}
            onSkip={toHome}
            onBackToLogin={handleBack}
            onContactSupport={() =>
              // TODO: open your support page or email here
              Alert.alert('Contact support', 'Support will be connected later.')
            }
            onSend={async sentTo => {
              // TODO: call your "send reset link" API here. Simulated for now.
              await runBusy(() => wait(900));
              nav.goBack();
              Alert.alert(
                'Check your email',
                `If an account exists for ${sentTo}, a reset link is on its way.`,
              );
            }}
          />
        );

      // ---------- New user setup ----------
      case 'role':
        return (
          <RoleSelectScreen
            onBack={handleBack}
            onSkip={() => {
              setRole('seeker');
              nav.push('area');
            }}
            onContinue={selected => {
              // TODO: save the chosen role with your API
              setRole(selected);
              // Providers choose their areas in their own setup
              nav.push(selected === 'provider' ? 'profile' : 'area');
            }}
          />
        );

      // Also used by "Edit" on the review screen
      case 'area':
        return (
          <AreaSelectScreen
            initialAreaId={area?.id}
            onBack={handleBack}
            onSkip={editing ? handleBack : () => nav.push('profile')}
            onConfirm={selected => {
              // TODO: save the chosen area with your API
              setArea(selected);
              if (editing) {
                nav.goBack();
              } else {
                nav.push('profile');
              }
            }}
          />
        );

      case 'profile': {
        const next: Stage = isProvider ? 'providerServices' : 'notifications';
        return (
          <ProfileScreen
            initialEmail={email}
            photoUri={photoUri}
            onPickPhoto={pickProfilePhoto}
            onBack={handleBack}
            onSkip={() => nav.push(next)}
            onSave={data => {
              // TODO: save the profile with your API
              setProfile(data);
              nav.push(next);
            }}
          />
        );
      }

      case 'notifications':
        return (
          <NotificationScreen
            onBack={handleBack}
            onSkip={toHome}
            onDone={result => {
              // TODO: send the result (and the push token, later) to your API
              setNotifStatus(result);
              toHome();
            }}
          />
        );

      // ---------- Settings (Profile tab) ----------
      case 'settings':
        return (
          <SettingsScreen
            name={profile?.name ?? 'NearHelp member'}
            email={profile?.email || email || 'No email added'}
            photoUri={photoUri}
            pushEnabled={notifStatus === 'granted'}
            provider={isProvider}
            onBack={handleBack}
            onNavigate={handleSettingsNavigate}
            onPushChange={enabled => {
              // TODO: save this preference with your API
              setNotifStatus(enabled ? 'granted' : 'skipped');
            }}
            onSmsChange={enabled => {
              // TODO: save this preference with your API
              console.log('SMS alerts', enabled);
            }}
            onLogout={handleLogout}
          />
        );

      case 'editProfile':
        return (
          <ProfileScreen
            draftKey="editProfile"
            initialName={profile?.name}
            initialEmail={profile?.email || email}
            photoUri={photoUri}
            onPickPhoto={pickProfilePhoto}
            onBack={handleBack}
            onSave={data => {
              // TODO: save the profile with your API
              setProfile(data);
              drafts.clear('editProfile.');
              nav.goBack();
            }}
          />
        );

      // ---------- Post a need: step 1 of 5 ----------
      case 'need':
        return (
          <NeedCategoryScreen
            initialCategoryId={need?.categoryId ?? needStart}
            initialIssueId={need?.issueId}
            onBack={handleBack}
            onCancel={() => {
              clearNeed();
              nav.reset([{stage: 'home'}]);
            }}
            onNext={selection => {
              setNeed(selection);
              nextNeedStep('needProblem');
            }}
          />
        );

      // ---------- Post a need: step 2 of 5 ----------
      case 'needProblem':
        return need ? (
          <NeedProblemScreen
            selection={need}
            initialDescription={problem?.description}
            initialUrgent={problem?.urgent}
            onBack={handleBack}
            onEditCategory={() => (editing ? nav.push('need') : nav.goBack())}
            onNext={saveProblem}
          />
        ) : (
          renderHome()
        );

      // ---------- Post a need: step 3 of 5 ----------
      case 'needPhotos':
        return (
          <NeedPhotosScreen
            initialPhotos={needPhotos}
            onBack={handleBack}
            onNext={photos => {
              setNeedPhotos(photos);
              nextNeedStep('needUrgency');
            }}
            onSkip={() => {
              setNeedPhotos([]);
              drafts.clear('need.photos');
              nextNeedStep('needUrgency');
            }}
          />
        );

      // ---------- Post a need: step 4 of 5 ----------
      case 'needUrgency':
        return (
          <NeedUrgencyScreen
            initialUrgency={problem?.urgent === false ? 'flexible' : 'emergency'}
            initialData={urgencyData ?? undefined}
            onBack={handleBack}
            onNext={saveUrgency}
          />
        );

      // ---------- Post a need: step 5 of 5 (review) ----------
      case 'needReview':
        return need && problem && urgencyData ? (
          <NeedReviewScreen
            need={need}
            problem={problem}
            photos={needPhotos}
            urgency={urgencyData}
            locationLabel={area?.pinLabel ?? 'Location not set'}
            areaName={area?.name ?? 'your area'}
            onBack={handleBack}
            onEditService={() => nav.push('need')}
            onEditLocation={() => nav.push('area')}
            onEditUrgency={() => nav.push('needUrgency')}
            onEditDescription={() => nav.push('needProblem')}
            onEditPhotos={() => nav.push('needPhotos')}
            onSubmit={submitNeed}
          />
        ) : (
          renderHome()
        );

      // ---------- Request posted ----------
      case 'needPosted':
        return request ? (
          <NeedPostedScreen
            referenceId={request.reference}
            providers={
              NEED_CATEGORIES.find(c => c.id === request.categoryId)
                ?.providers ?? 'providers'
            }
            areaName={request.areaName}
            onHome={handleBack}
            onViewRequest={() =>
              nav.reset([
                {stage: 'home'},
                {stage: 'requests'},
                {stage: 'requestDetails', requestId: request.id},
              ])
            }
          />
        ) : (
          renderHome()
        );

      // ---------- My requests ----------
      case 'requests':
        return (
          <RequestsScreen
            requests={market.requests}
            chatUnread={chatUnread}
            onBack={handleBack}
            onTabPress={handleTabPress}
            onRequestPress={openRequest}
            onPostNeed={() => startNeed()}
          />
        );

      case 'requestDetails':
        if (!request) {
          return renderHome();
        }
        if (request.status === 'expired') {
          return (
            <RequestExpiredScreen
              reference={request.reference}
              serviceName={getServiceName(request.category)}
              areaName={request.areaName}
              onBack={handleBack}
              onRepost={() =>
                runBusy(async () => {
                  // TODO: call your "repost request" API here
                  await wait(800);
                  market.repost(request); // this screen then shows the details
                })
              }
              onCancelRequest={() => cancelRequest(request.id)}
            />
          );
        }
        return (
          <RequestDetailsScreen
            request={request}
            onBack={handleBack}
            onOfferPress={offer =>
              nav.push('providerProfile', {
                requestId: request.id,
                offerId: offer.id,
              })
            }
            onChat={offer => openOfferChat(request, offer)}
            onAccept={offer =>
              setAccepting({requestId: request.id, offerId: offer.id})
            }
            onViewBooking={() => nav.push('booking', {requestId: request.id})}
            onComplete={() => {
              // TODO: call your "complete job" API here
              market.patch(request.id, {status: 'completed'});
              nav.push('review', {requestId: request.id});
            }}
            onReview={() => nav.push('review', {requestId: request.id})}
            onCancel={() => setCancellingId(request.id)}
          />
        );

      case 'providerProfile': {
        const offer = findOffer(request, route.offerId);
        return request && offer ? (
          <ProviderProfileScreen
            provider={getProvider(offer.providerId)}
            price={offer.price}
            onBack={handleBack}
            onChat={() => openOfferChat(request, offer)}
            onAccept={
              request.status === 'active'
                ? () => setAccepting({requestId: request.id, offerId: offer.id})
                : undefined
            }
          />
        ) : (
          renderHome()
        );
      }

      case 'booking': {
        const offer = findOffer(request, request?.acceptedOfferId);
        return request && offer ? (
          <BookingScreen
            request={request}
            offer={offer}
            onBack={handleBack}
            onMessage={() => openOfferChat(request, offer)}
            onDone={() => nav.reset([{stage: 'home'}])}
            onCancel={() => setCancellingId(request.id)}
          />
        ) : (
          renderHome()
        );
      }

      case 'review': {
        const offer = findOffer(request, request?.acceptedOfferId);
        return request && offer ? (
          <ReviewServiceScreen
            request={request}
            provider={getProvider(offer.providerId)}
            onBack={handleBack}
            onSkip={handleBack}
            onSubmit={({rating}) => {
              // TODO: send the whole review to your API
              market.patch(request.id, {rating});
              nav.goBack();
            }}
          />
        ) : (
          renderHome()
        );
      }

      case 'inbox':
        return (
          <InboxScreen
            notices={market.notices}
            chatUnread={chatUnread}
            onBack={handleBack}
            onTabPress={handleTabPress}
            onMarkAllRead={() => market.readNotices()}
            onAction={handleNotice}
            onPreferences={() => nav.push('settings')}
          />
        );

      // ---------- Chat (customers and providers) ----------
      case 'chats':
        return (
          <ChatListScreen
            chats={sideChats}
            provider={isProvider}
            onBack={handleBack}
            onTabPress={handleTabPress}
            onChatPress={chat => nav.push('chat', {chatId: chat.id})}
          />
        );

      case 'chat': {
        const chat = chats.chats.find(c => c.id === route.chatId);
        if (!chat) {
          return renderHome();
        }
        const chatRequest = findRequest(chat.requestId);
        const offer = findOffer(chatRequest, chat.offerId);
        const hired =
          offer &&
          chatRequest?.acceptedOfferId === offer.id &&
          chatRequest.status !== 'cancelled';
        return (
          <ChatScreen
            key={chat.id}
            chat={chat}
            price={offer ? formatRupees(offer.price) : undefined}
            detail={offer?.availability}
            phone={hired ? getProvider(offer.providerId).phone : chat.phone}
            onBack={handleBack}
            onAccept={
              offer && chatRequest?.status === 'active'
                ? () =>
                    setAccepting({
                      requestId: chatRequest.id,
                      offerId: offer.id,
                    })
                : undefined
            }
            onSend={content => chats.send(chat.id, content)}
            onRead={chats.markRead}
          />
        );
      }

      case 'home':
        return renderHome();

      default:
        return (
          <ProviderFlow
            route={route}
            previous={previous}
            nav={nav}
            account={account}
            chats={chats}
            chatUnread={chatUnread}
            drafts={drafts}
            editing={editing}
            onBack={handleBack}
            onTabPress={handleTabPress}
            onFinishSetup={toProviderHome}
          />
        );
    }
  };

  const acceptingRequest = findRequest(accepting?.requestId);
  const acceptingOffer = findOffer(acceptingRequest, accepting?.offerId);

  return (
    <DraftContext.Provider value={drafts}>
      <SafeAreaProvider initialMetrics={initialWindowMetrics}>
        {/* On Android the headers already leave room for the status bar */}
        <SafeAreaView
          edges={Platform.OS === 'ios' ? ['top', 'bottom'] : ['bottom']}
          style={styles.root}>
          {renderScreen()}
        </SafeAreaView>

        {acceptingRequest && acceptingOffer ? (
          <AcceptOfferSheet
            request={acceptingRequest}
            offer={acceptingOffer}
            onConfirm={confirmOffer}
            onClose={() => setAccepting(null)}
          />
        ) : null}
        {cancellingId ? (
          <CancelRequestSheet
            onConfirm={() => cancelRequest(cancellingId)}
            onClose={() => setCancellingId(null)}
          />
        ) : null}
      </SafeAreaProvider>
    </DraftContext.Provider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});

export default App;
