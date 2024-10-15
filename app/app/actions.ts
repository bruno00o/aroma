'use server'

import PocketBase, { ClientResponseError, RecordModel } from 'pocketbase';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { Calendar } from '@/types';

const pb = new PocketBase(process.env.POCKETBASE_URL);

function codeToMessage(code: string) {
    switch (code) {
        case 'validation_invalid_email':
            return "L'adresse email n'est pas valide ou déjà utilisée";
        case 'validation_required':
            return "Ce champ est obligatoire";
        case 'validation_length_out_of_range':
            return "Le mot de passe doit contenir entre 8 et 72 caractères";
        default:
            return "Une erreur s'est produite";
    }
}

function getErrorMessage(error: unknown) {
    if (error instanceof ClientResponseError) {
        if (error.status === 403) {
            return "Confirme ton adresse email avant de te connecter";
        }

        const errorData = error.data?.data;
        if (errorData && Object.keys(errorData).length) {
            const [firstField] = Object.keys(errorData);
            const firstErrorCode = errorData[firstField]?.code;

            return codeToMessage(firstErrorCode || 'unknown');
        }
    }
    return "Impossible de t'authentifier";
}

function setAuthCookie(token: string, model: RecordModel) {
    const cookie = JSON.stringify({ token, model });
    const expirationDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    cookies().set('pb_auth', cookie, {
        secure: true,
        path: '/',
        sameSite: 'strict',
        httpOnly: true,
        expires: expirationDate
    });
}

export async function login(formData: FormData): Promise<{ success: boolean, message: string }> {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
        const { token, record: model } = await pb.collection('users').authWithPassword(email, password);
        setAuthCookie(token, model);
    } catch (error) {
        return { success: false, message: getErrorMessage(error) };
    }

    return { success: true, message: 'Connexion réussie' };
}

export async function signup(formData: FormData): Promise<{ success: boolean, message: string }> {
    const firstName = formData.get('first-name') as string;
    const lastName = formData.get('last-name') as string;
    const username = formData.get('username') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const passwordConfirm = formData.get('password-confirm') as string;

    const data = {
        "username": username,
        "email": email,
        "password": password,
        "passwordConfirm": passwordConfirm,
        "first_name": firstName,
        "name": lastName
    };

    try {
        await pb.collection('users').create(data);
        await pb.collection('users').requestVerification(email);
    } catch (error) {
        return { success: false, message: getErrorMessage(error) };
    }

    return { success: true, message: `Un email de confirmation a été envoyé à ${email}` };
}

export async function logout() {
    cookies().delete('pb_auth');
    pb.authStore.clear();
    redirect('/');
}

export async function forgotPassword(formData: FormData): Promise<{ success: boolean, message: string }> {
    const email = formData.get('email') as string;

    try {
        await pb.collection('users').requestPasswordReset(email);
    } catch (error) {
        return { success: false, message: getErrorMessage(error) };
    }

    return { success: true, message: `Un email de réinitialisation a été envoyé à ${email}` };
}

export async function fetchUserCalendars(): Promise<Calendar[]> {
    const cookie = cookies().get('pb_auth');
    if (!cookie) {
        return [];
    }

    const { token, model } = JSON.parse(cookie.value);
    pb.authStore.save(token, model)

    try {
        const data = await pb.collection('calendars').getFullList();
        return data as Calendar[];
    } catch (error) {
        console.error(error);
    }

    return [];
}
