import { SignInButton, UserButton } from '@clerk/clerk-react';
import { Authenticated, Unauthenticated, AuthLoading } from 'convex/react';
import { withConvexProvider } from '../lib/convex';
import Content from "./Content";

function NavBarComponent() {
    return (
        <main>
            <Unauthenticated>
                <SignInButton />
            </Unauthenticated>
            <Authenticated>
                <UserButton />
                <Content />
            </Authenticated>
            <AuthLoading>
                <p>Still loading</p>
            </AuthLoading>
        </main>
    );
}

const NavBar = withConvexProvider(NavBarComponent);
export default NavBar;