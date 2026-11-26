import { Redirect } from 'expo-router';

export default function Index() {
  // TODO: check auth session; redirect to sign-in if no session
  return <Redirect href="/(tabs)" />;
}
