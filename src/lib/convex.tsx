// Initialized once so all components share the same client.
import { ConvexReactClient } from "convex/react";
import type { FunctionComponent, JSX } from "react";
import { ClerkProvider, useAuth } from '@clerk/clerk-react';
import { ConvexProviderWithClerk } from 'convex/react-clerk';


const convexUrl = import.meta.env.PUBLIC_CONVEX_URL;
if (!convexUrl) {
  throw new Error("CONVEX_URL environment variable is not defined");
}
const client = new ConvexReactClient(convexUrl);

const PUBLISHABLE_KEY = import.meta.env.PUBLIC_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error('Add your Clerk Publishable Key to the .env file')
}


export function withConvexProvider<Props extends JSX.IntrinsicAttributes>(
  Component: FunctionComponent<Props>,
) {
  return function WithConvexProvider(props: Props) {
    return (
        <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
            <ConvexProviderWithClerk client={client} useAuth={useAuth}>
                <Component {...props} />
            </ConvexProviderWithClerk>
        </ClerkProvider>
    );
  };
}
