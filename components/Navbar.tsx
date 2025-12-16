import { currentUser } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import NavbarClient from './NavbarClient';

export default async function Navbar() {
    const user = await currentUser();
    let credits = 0;
    let plan = 'FREE';

    if (user) {
        const dbUser = await db.user.findUnique({
            where: { email: user.emailAddresses[0].emailAddress }
        });
        credits = dbUser?.credits ?? 0;
        plan = dbUser?.plan ?? 'FREE';
    }

    return <NavbarClient credits={credits} plan={plan} />;
}
