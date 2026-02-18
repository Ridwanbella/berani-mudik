'use server';

import { cookies } from 'next/headers';

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin_dishub';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Sulteng2026!';

export async function loginAdmin(formData: FormData) {
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        // Set a secure cookie for authentication
        const cookieStore = await cookies();
        cookieStore.set('admin_token', 'dishub_authorized_session', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 12, // 12 hours
            path: '/',
        });
        return { success: true };
    }

    return { success: false, error: 'Username atau password salah' };
}

export async function logoutAdmin() {
    const cookieStore = await cookies();
    cookieStore.delete('admin_token');
    return { success: true };
}

export async function checkAuth() {
    const cookieStore = await cookies();
    const token = cookieStore.get('admin_token');
    return !!token;
}
