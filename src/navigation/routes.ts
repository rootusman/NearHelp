export type Stage =
  // Getting started
  | 'splash'
  | 'onboarding'
  | 'auth'
  | 'login'
  | 'otp'
  | 'emailVerify'
  | 'reset'
  | 'role'
  | 'area'
  | 'profile'
  | 'notifications'
  // Customer
  | 'home'
  | 'requests'
  | 'requestDetails'
  | 'providerProfile'
  | 'booking'
  | 'review'
  | 'inbox' // the notifications list
  // Post a need
  | 'need'
  | 'needProblem'
  | 'needPhotos'
  | 'needUrgency'
  | 'needReview'
  | 'needPosted'
  // Provider
  | 'providerServices'
  | 'providerAreas'
  | 'providerHours'
  | 'providerIdentity'
  | 'providerStatus'
  | 'leads'
  | 'leadDetails'
  | 'sendQuote'
  | 'quoteSent'
  | 'jobs'
  | 'ratings'
  // Shared by customers and providers
  | 'chats'
  | 'chat'
  | 'settings'
  | 'editProfile';

export type Route = {
  stage: Stage;
  requestId?: string;
  offerId?: string;
  chatId?: string;
  leadId?: string;
};

export type RouteParams = Omit<Route, 'stage'>;

export type Navigation = {
  push: (stage: Stage, params?: RouteParams) => void;
  replace: (stage: Stage, params?: RouteParams) => void;
  reset: (routes: Route[]) => void;
  goBack: () => void;
};
