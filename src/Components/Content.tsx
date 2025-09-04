import { api } from '../../convex/_generated/api';
import { useQuery } from 'convex/react'

const Content = () => {
    const messages = useQuery(api.files.getForCurrentUser);
    return <div>Authenticated content: {messages?.length}</div>
}

export default Content;