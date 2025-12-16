import { currentUser } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import NavbarClient from './NavbarClient';

export default async function Navbar() {
    const user = await currentUser();
    let credits = 0;
    let plan = 'FREE';

    if (user) {
        const userEmail = user.emailAddresses?.[0]?.emailAddress;
        if (userEmail) {
            const dbUser = await db.user.findUnique({
                where: { email: userEmail }
            });
            credits = dbUser?.credits ?? 0;
            plan = (dbUser?.plan as string) ?? 'FREE';
        }
    }

    return <NavbarClient credits={credits} plan={plan} />;
}
