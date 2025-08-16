// src/app/api/login/route.ts
import prisma from '../../../../lib/prisma'; // Adjust the path as necessary

export async function POST(req) {
    const { email, password } = await req.json();
    const user = await prisma.user.findUnique({ where: { email } });
    if (user && user.password === password) { // Use proper hashing in production
        return new Response(JSON.stringify({ message: 'Login successful', user }), { status: 200 });
    } else {
        return new Response(JSON.stringify({ message: 'Invalid credentials' }), { status: 401 });
    }
}