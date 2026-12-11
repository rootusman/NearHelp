/**
 * @format
 */

import {startApp, TestApp, toHome, toSignUp} from './helpers';

const DESCRIPTION = 'The kitchen pipe is leaking under the sink.';
const PROBLEM_HINT =
  'Describe what is happening and where. Include the location in your home, since when, and anything you have tried.';

let app: TestApp;

beforeEach(async () => {
  jest.useFakeTimers();
  app = await startApp();
});

afterEach(async () => {
  await app.stop();
  jest.useRealTimers();
});

/** From Home to the review step. */
const fillRequest = async () => {
  await app.tap('Post a need');
  await app.tap('Next');
  await app.type(PROBLEM_HINT, DESCRIPTION);
  await app.tap('Next');
  await app.tap('Skip for now');
  await app.type('2,000 - 4,000', '3000 - 5000');
  await app.tap('Next');
};

describe('customer', () => {
  test('posts a request, gets offers, chats, books and reviews', async () => {
    await toHome(app);
    await fillRequest();
    expect(app.sees('Review your request')).toBe(true);
    await app.tap('Submit request');
    await app.wait(1100);
    expect(app.sees('Request posted')).toBe(true);
    await app.tap('Back to home');

    // Listed under Requests, then opened
    await app.tap('Requests');
    expect(app.sees('Open (3)')).toBe(true);
    await app.tap('Open Pipe leak or burst pipe');
    expect(app.sees(DESCRIPTION)).toBe(true);
    expect(app.sees('Waiting for offers')).toBe(true);
    await app.wait(6000);
    expect(app.sees('3 Offers Received')).toBe(true);
    expect(app.sees('Rs. 3,000')).toBe(true);

    // Provider profile and chat
    await app.tap('View profile of Tariq Mehmood');
    expect(app.sees('Verified Credentials')).toBe(true);
    await app.tap('Chat');
    await app.tap('Call Tariq Mehmood');
    expect(app.alert).toHaveBeenLastCalledWith(
      'Phone number hidden',
      expect.any(String),
    );
    await app.type('Message', 'When can you come?');
    await app.tap('Send message');
    expect(app.sees('When can you come?')).toBe(true);
    await app.wait(1600);
    expect(app.sees('I will keep you posted here')).toBe(true);

    // Booking
    await app.tap('Accept offer');
    await app.tap('Confirm and hire');
    expect(app.sees('Tariq is booked!')).toBe(true);
    await app.tap('Message');
    expect(app.sees('When can you come?')).toBe(true);
    expect(app.canTap('Accept offer')).toBe(false);
    await app.tap('Go back');
    await app.tap('Go back');
    expect(app.sees('Request Details')).toBe(true);

    // Done and reviewed
    await app.tap('Mark job as done');
    expect(app.canTap('Submit review')).toBe(false);
    await app.tap('Rate 5 of 5');
    await app.tap('Submit review');
    expect(app.sees('Your review')).toBe(true);
    await app.tap('Go back');
    expect(app.sees('Completed (2)')).toBe(true);
  });

  test('expired request: opens the expired screen and can be reposted', async () => {
    await toHome(app);
    await app.tap('Requests');
    await app.tap('Open Kitchen sink drain blocked');
    expect(app.sees('No replies yet')).toBe(true);
    await app.hardwareBack();
    expect(app.sees('My requests')).toBe(true);
    await app.tap('Open Kitchen sink drain blocked');
    await app.tap('Repost to more providers');
    await app.wait(900);
    expect(app.sees('Waiting for offers')).toBe(true);
    await app.wait(6000);
    expect(app.sees('3 Offers Received')).toBe(true);
  });

  test('expired request: can be cancelled', async () => {
    await toHome(app);
    await app.tap('Requests');
    await app.tap('Open Kitchen sink drain blocked');
    await app.tap('Cancel request');
    await app.answer('Cancel request');
    expect(app.sees('Cancelled (1)')).toBe(true);
  });

  test('cancels an open request with a reason', async () => {
    await toHome(app);
    await app.tap('Requests');
    await app.tap('View offers: Emergency Pipe Leak Repair');
    await app.tap('Cancel request');
    await app.tap('Keep request');
    expect(app.sees('3 Offers Received')).toBe(true);
    await app.tap('Cancel request');
    await app.tap('Change of plans');
    await app.tap('Confirm cancellation');
    expect(app.sees('Cancelled (1)')).toBe(true);
  });

  test('notifications open the offer, chat and review', async () => {
    await toHome(app);
    await app.tap('Notifications');
    await app.tap('View offer');
    expect(app.sees('Request Details')).toBe(true);
    await app.hardwareBack();
    await app.tap('Reply directly');
    expect(app.canTap('Send message')).toBe(false); // nothing typed yet
    expect(app.sees('Tariq Mehmood')).toBe(true);
    await app.tap('Go back');
    await app.tap('Write review');
    expect(app.sees('How was the job?')).toBe(true);
    await app.tap('Go back');
    await app.tap('Chat');
    expect(app.canTap('Open chat with Tariq Mehmood')).toBe(true);
  });

  test('home search opens the matching category', async () => {
    await toHome(app);
    await app.type('What do you need help with?', 'geyser repair');
    await app.submit('What do you need help with?');
    expect(app.sees('Specific Plumbing Issue')).toBe(true);
  });
});

describe('values and back', () => {
  test('sign-up keeps what was typed', async () => {
    await toSignUp(app);
    await app.type('300 1234567', '3001234567');
    await app.tap('Send OTP');
    expect(app.sees('••••• 4567')).toBe(true);
    await app.hardwareBack();
    expect(app.valueOf('300 1234567')).toBe('3001234567');
    await app.tap('Send OTP');
    await app.type('Verification code', '123456');
    await app.tap('Verify');
    await app.tap('Continue');
    await app.tap('Confirm area');
    await app.type('Alex Morgan', 'Sam Lee');
    await app.tap('Go back');
    await app.hardwareBack();
    expect(app.sees('How will you use NearHelp?')).toBe(true);
    await app.tap('Continue');
    await app.tap('Confirm area');
    expect(app.valueOf('Alex Morgan')).toBe('Sam Lee');
    await app.tap('Save and continue');
    await app.tap('Not now');
    expect(app.sees('Hi, Sam')).toBe(true);
    expect(await app.hardwareBack()).toBe(false); // leaves the app from Home
  });

  test('email sign-up keeps the email, password and method', async () => {
    await toSignUp(app);
    await app.tap('Email');
    await app.type('you@example.com', 'sam@example.com');
    await app.type('Enter password', 'Passw0rd!');
    await app.tap('Create account');
    await app.tap('Use a different email');
    expect(app.valueOf('you@example.com')).toBe('sam@example.com');
    expect(app.valueOf('Enter password')).toBe('Passw0rd!');
  });

  test('request posting keeps unsaved values in both directions', async () => {
    await toHome(app);
    await app.tap('Electrician');
    await app.tap('Next');
    await app.type(PROBLEM_HINT, DESCRIPTION);
    await app.hardwareBack(); // without tapping Next
    expect(app.sees('Specific Electrical Issue')).toBe(true);
    await app.tap('Next');
    expect(app.valueOf(PROBLEM_HINT)).toBe(DESCRIPTION);
    await app.tap('Next');
    await app.tap('Add photo');
    await app.answer('Choose from gallery');
    await app.tap('Go back'); // the upload is still running
    await app.tap('Next');
    await app.wait(4000);
    expect(app.sees('Uploaded')).toBe(true);
    await app.tap('Next');
    await app.type('2,000 - 4,000', '1500');
    await app.tap('Go back');
    await app.tap('Next');
    expect(app.valueOf('2,000 - 4,000')).toBe('1500');
    await app.tap('Today'); // an emergency is still an emergency today
    await app.tap('Next');
    expect(app.sees('Today (ASAP)')).toBe(true);
    expect(app.sees('PHOTOS (1 ATTACHED)')).toBe(true);
  });

  test('editing from the review: Back discards, Next saves', async () => {
    await toHome(app);
    await fillRequest();
    await app.tap('Edit description');
    await app.type(PROBLEM_HINT, 'Something else that is long enough.');
    await app.hardwareBack();
    expect(app.sees(DESCRIPTION)).toBe(true);
    await app.tap('Edit description');
    expect(app.valueOf(PROBLEM_HINT)).toBe(DESCRIPTION);
    await app.type(PROBLEM_HINT, 'Something else that is long enough.');
    await app.tap('Next');
    expect(app.sees('Something else that is long enough.')).toBe(true);
    await app.tap('Edit service location');
    await app.tap('Confirm area');
    expect(app.sees('Sector F-7/2, Street 14')).toBe(true);
    await app.hardwareBack();
    expect(app.sees('How urgent is it?')).toBe(true);
  });

  test('back after posting goes home, not into the form', async () => {
    await toHome(app);
    await fillRequest();
    await app.tap('Submit request');
    await app.hardwareBack(); // ignored while sending
    await app.wait(1100);
    expect(app.sees('Request posted')).toBe(true);
    await app.hardwareBack();
    expect(app.sees('Services in your area')).toBe(true);
    expect(await app.hardwareBack()).toBe(false);
  });

  test('log out, then back to sign up', async () => {
    await toHome(app);
    await app.tap('Profile');
    await app.tap('Log out');
    await app.answer('Log out');
    expect(app.sees('Welcome back to NearHelp')).toBe(true);
    await app.hardwareBack();
    expect(app.sees('Get help from trusted people nearby')).toBe(true);
  });
});

describe('provider', () => {
  const toProviderSetup = async () => {
    await toSignUp(app);
    await app.type('300 1234567', '3001234567');
    await app.tap('Send OTP');
    await app.tap('Skip');
    await app.tap('I provide a serviceOffer your skills, get notified of nearby requests, and earn locally.');
    await app.tap('Continue');
    await app.type('Alex Morgan', 'Sam Lee');
    await app.tap('Save and continue');
    expect(app.sees('What services do you offer?')).toBe(true);
  };

  test('completes the setup and gets verified', async () => {
    await toProviderSetup();
    await app.tap('Electrician');
    await app.tap('Continue');
    expect(app.sees('Select at least one skill')).toBe(true);
    await app.tap('Wiring');
    await app.tap('Continue');
    await app.tap('Bahria Town');
    expect(app.sees('4 areas selected')).toBe(true);
    await app.hardwareBack();
    expect(app.sees('1 Selected')).toBe(true);
    await app.tap('Continue');
    expect(app.sees('4 areas selected')).toBe(true);
    await app.tap('Continue');
    await app.tap('Edit Monday hours');
    await app.tap('08:00 AM - 04:00 PM');
    expect(app.sees('08:00 AM - 04:00 PM')).toBe(true);
    await app.tap('Continue');
    await app.tap('Submit for review');
    expect(app.sees('Add both sides of your ID card')).toBe(true);
    await app.tap('Choose ID card (Front)');
    await app.tap('Choose ID card (Back)');
    await app.wait(4000);
    await app.tap('Submit for review');
    expect(app.sees('Under review')).toBe(true);
    await app.tap('Start receiving jobs');
    expect(app.sees('Power outage or tripping breaker')).toBe(true);
    expect(app.canTap('Open verification status')).toBe(false);
  });

  test('sends a quote, gets the job, chats and completes it', async () => {
    await toProviderSetup();
    await app.tap('Skip');
    await app.tap('Skip');
    await app.tap('Skip');
    await app.tap('Skip');
    await app.tap('Open lead Kitchen pipe burst & severe leaking');
    await app.tap('Send quote');
    await app.tap('Send quote');
    expect(app.sees('Enter your price')).toBe(true);
    await app.type('Your price', '3800');
    await app.hardwareBack();
    await app.tap('Send quote');
    expect(app.valueOf('Your price')).toBe('3,800');
    await app.tap('Send quote');
    expect(app.sees('Quote sent successfully!')).toBe(true);
    await app.tap('View my quote');
    expect(app.sees('Awaiting response')).toBe(true);
    await app.wait(8100);
    await app.tap('View in Jobs');
    expect(app.sees('Active (3)')).toBe(true);
    await app.tap('Chat with Sara K.');
    await app.tap('I am on my way');
    expect(app.sees('I am on my way')).toBe(true);
    await app.tap('Go back');
    await app.tap('Complete job for Sara K.');
    await app.answer('Completed');
    expect(app.sees('Completed (2)')).toBe(true);
    await app.hardwareBack();
    expect(app.sees("I'm available for jobs")).toBe(true);
    expect(await app.hardwareBack()).toBe(false);
  });

  test('closed leads, ratings, settings and switching modes', async () => {
    await toHome(app);
    await app.tap('Profile');
    await app.tap('Switch to provider');
    await app.tap('Skip');
    await app.tap('Skip');
    await app.tap('Skip');
    await app.tap('Skip');
    await app.tap('Open lead Water tank cleaning & float valve repair');
    await app.tap('Not interested');
    await app.tap('Closed (2)');
    await app.tap('Open lead Water tank cleaning & float valve repair');
    expect(app.sees('This lead is no longer available')).toBe(true);
    await app.tap('Back to leads');
    await app.tap('Profile');
    await app.tap('Ratings & reviews');
    expect(app.sees('Recent Feedback')).toBe(true);
    await app.tap('Go back');
    await app.tap('Coverage areas');
    await app.tap('Sector F-7');
    await app.tap('Go back'); // not saved
    await app.tap('Coverage areas');
    expect(app.sees('3 areas selected')).toBe(true);
    await app.tap('Sector F-7');
    await app.tap('Save');
    await app.tap('Switch to customer');
    expect(app.sees('Services in your area')).toBe(true);
    await app.tap('Profile');
    await app.tap('Switch to provider');
    expect(app.sees("I'm available for jobs")).toBe(true);
  });
});
