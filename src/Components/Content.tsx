import { api } from '../../convex/_generated/api';
import { useQuery } from 'convex/react'

const Content = () => {
    console.log("Content component rendering"); // Add this
    const messages = useQuery(api.messages.getForCurrentUser);
    console.log("Query result:", messages);
    return <div>Authenticated content: {messages?.length}</div>
}

export default Content;