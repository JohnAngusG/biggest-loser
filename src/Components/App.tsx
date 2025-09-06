import { SignInButton, UserButton } from '@clerk/clerk-react';
import { Authenticated, Unauthenticated, AuthLoading } from 'convex/react';
import { withConvexProvider } from '../lib/convex';
import RecordForm from './RecordForm';
import "../../convex/_generated/api";
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import WeightList from './WeightList';
import SoloChart from './SoloChart';

function AppComponent() {
    const getPictures = useQuery(api.files.list);

    

    return (
        <main>
            <Unauthenticated>
                <SignInButton />
            </Unauthenticated>
            <Authenticated>
                <UserButton />
                <RecordForm />
                <WeightList />
                <SoloChart />
            </Authenticated>
            <AuthLoading>
                <p>Still loading</p>
            </AuthLoading>
        </main>
    );
}

const App = withConvexProvider(AppComponent);
export default App;