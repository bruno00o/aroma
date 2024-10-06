'use server'

import PocketBase, { ClientResponseError } from 'pocketbase';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const pb = new PocketBase(process.env.POCKETBASE_URL);

function codeToMessage(code: string) {
    console.log('code', code);
    switch (code) {
        case 'validation_invalid_email':
            return 'L\'adresse email est invalide ou déjà utilisée';
        case 'validation_required':
            return 'Ce champ est requis';
        case 'validation_length_out_of_range':
            return 'Le mot de passe doit contenir entre 8 et 72 caractères';
        default:
            return 'Une erreur s\'est produite';
    }
}

export async function login(formData: FormData) {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
        const { token, record: model } = await pb
            .collection('users')
            .authWithPassword(email, password);

        const cookie = JSON.stringify({ token, model });

        cookies().set('pb_auth', cookie, {
            secure: true,
            path: '/',
            sameSite: 'strict',
            httpOnly: true,
        });
    } catch (error) {
        console.error(error);
        throw new Error('Impossible de t\'authentifier');
    }

    redirect('/dashboard');
}

export async function signup(formData: FormData) {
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
    } catch (error) {
        console.error(error);
        if (error instanceof ClientResponseError) {
            const errorData = error.data.data;

            const errorFields = Object.keys(errorData);

            const firstField = errorFields[0];
            const firstErrorCode = errorData[firstField].code;

            throw new Error(codeToMessage(firstErrorCode));
        }
        throw new Error(codeToMessage('unknown'));
    }
    redirect('/login');
}

export async function logout() {
    cookies().delete('pb_auth');
    redirect('/');
}