'use server'

import PocketBase, { ClientResponseError, RecordModel } from 'pocketbase';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { Calendar } from '@/types';
import { isDemoAccount } from './demo';

const DEMO_DENIED_MESSAGE = "Indisponible en mode démo";

const pb = new PocketBase(process.env.POCKETBASE_URL);

function codeToMessage(code: string) {
    switch (code) {
        case 'validation_invalid_email':
            return "L'adresse email n'est pas valide ou déjà utilisée";
        case 'validation_invalid_username':
            return "Ce nom d'utilisateur est déjà utilisé";
        case 'validation_required':
            return "Ce champ est obligatoire";
        case 'validation_length_out_of_range':
            return "Le mot de passe doit contenir entre 8 et 72 caractères";
        case 'validation_invalid_url':
            return "L'url n'est pas valide";
        case 'validation_invalid_token':
            return "Ce lien n'est plus valide, refais une demande";
        case 'validation_values_mismatch':
            return "Les mots de passe ne correspondent pas";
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

async function setAuthCookie(token: string, model: RecordModel) {
    const cookie = JSON.stringify({ token, model });
    const expirationDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    (await cookies()).set('pb_auth', cookie, {
        secure: true,
        path: '/',
        sameSite: 'lax',
        httpOnly: true,
        expires: expirationDate
    });
}

export async function login(_currentState: unknown, formData: FormData): Promise<{ success: boolean, message: string }> {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
        const { token, record: model } = await pb.collection('users').authWithPassword(email, password);
        await setAuthCookie(token, model);
    } catch (error) {
        return { success: false, message: getErrorMessage(error) };
    }

    return { success: true, message: 'Connexion réussie' };
}

export async function signup(_currentState: unknown, formData: FormData): Promise<{ success: boolean, message: string }> {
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
    (await cookies()).delete('pb_auth');
    pb.authStore.clear();
    redirect('/');
}

export async function forgotPassword(_currentState: unknown, formData: FormData): Promise<{ success: boolean, message: string }> {
    const email = formData.get('email') as string;

    try {
        await pb.collection('users').requestPasswordReset(email);
    } catch (error) {
        return { success: false, message: getErrorMessage(error) };
    }

    return { success: true, message: `Un email de réinitialisation a été envoyé à ${email}` };
}

export async function confirmEmail(token: string): Promise<{ success: boolean, message: string }> {
    try {
        await pb.collection('users').confirmVerification(token);
    } catch {
        return { success: false, message: "Ce lien de confirmation n'est plus valide" };
    }

    return { success: true, message: "Ton adresse email est confirmée" };
}

export async function resetPassword(_currentState: unknown, formData: FormData): Promise<{ success: boolean, message: string }> {
    const token = formData.get('token') as string;
    const password = formData.get('password') as string;
    const passwordConfirm = formData.get('password-confirm') as string;

    try {
        await pb.collection('users').confirmPasswordReset(token, password, passwordConfirm);
    } catch (error) {
        return { success: false, message: getErrorMessage(error) };
    }

    return { success: true, message: "Ton mot de passe a été modifié" };
}

export async function fetchUserCalendars(userId?: string): Promise<Calendar[]> {
    const cookie = (await cookies()).get('pb_auth');
    if (!cookie) {
        return [];
    }

    const { token, model } = JSON.parse(cookie.value);
    pb.authStore.save(token, model)

    try {
        const data = await pb.collection('calendars').getList(1, 100, {
            filter: pb.filter("students ~ {:id}", { id: userId ?? model.id }),
            requestKey: userId ? 'friendCalendars' : 'userCalendars'
        });
        return data.items as Calendar[];
    } catch (error) {
        console.error(error);
    }

    return [];
}

export async function updateProfile(_currentState: unknown, formData: FormData): Promise<{ success: boolean, message: string, data?: { username: string, first_name: string, name: string } }> {
    const username = formData.get('username') as string;
    const firstName = formData.get('first_name') as string;
    const name = formData.get('name') as string;

    const data = {
        username,
        first_name: firstName,
        name
    };

    const cookie = (await cookies()).get('pb_auth');
    if (!cookie) {
        return { success: false, message: 'Tu n\'es pas connecté' };
    }

    const { token, model } = JSON.parse(cookie.value);
    if (isDemoAccount(model)) {
        return { success: false, message: DEMO_DENIED_MESSAGE };
    }
    pb.authStore.save(token, model)

    try {
        const newModel = await pb.collection('users').update(model.id, data);
        pb.authStore.save(token, newModel);
        await setAuthCookie(token, newModel);
        return { success: true, message: 'Profil mis à jour', data };
    } catch (error) {
        console.error(error);
        return { success: false, message: getErrorMessage(error) };
    }
}

export async function postNewCalendar(_currentState: unknown, formData: FormData): Promise<{ success: boolean, message: string }> {
    const name = formData.get('name') as string;
    const url = formData.get('url') as string;

    const cookie = (await cookies()).get('pb_auth');
    if (!cookie) {
        return { success: false, message: 'Tu n\'es pas connecté' };
    }

    const { token, model } = JSON.parse(cookie.value);
    if (isDemoAccount(model)) {
        return { success: false, message: DEMO_DENIED_MESSAGE };
    }
    pb.authStore.save(token, model)

    const students = [model.id];

    try {
        await pb.collection('calendars').create({ name, url, students });
        return { success: true, message: 'Calendrier créé' };
    } catch (error) {
        console.error(error);
        return { success: false, message: getErrorMessage(error) };
    }
}

export async function deleteCalendar(id: string, students: string[]) {
    const cookie = (await cookies()).get('pb_auth');
    if (!cookie) {
        return { success: false, message: 'Tu n\'es pas connecté' };
    }

    const { token, model } = JSON.parse(cookie.value);
    if (isDemoAccount(model)) {
        return { success: false, message: DEMO_DENIED_MESSAGE };
    }
    pb.authStore.save(token, model)

    const studentsUpdated = students.filter(student => student !== model.id);

    try {
        await pb.collection('calendars').update(id, { students: studentsUpdated });
    } catch (error) {
        console.error(error);
    }
}

export async function getFriends() {
    const cookie = (await cookies()).get('pb_auth');
    if (!cookie) {
        return [];
    }

    const { token, model } = JSON.parse(cookie.value);
    pb.authStore.save(token, model)

    try {
        const data = await pb.collection('friendships').getFullList({ expand: 'receiver,sender' });
        return data as RecordModel[];
    } catch (error) {
        console.error(error);
    }

    return [];
}


export async function friendRequest(receiver: string) {
    const cookie = (await cookies()).get('pb_auth');

    if (!cookie) {
        throw new Error('Tu n\'es pas connecté');
    }

    const { token, model } = JSON.parse(cookie.value);
    if (isDemoAccount(model)) {
        throw new Error(DEMO_DENIED_MESSAGE);
    }
    pb.authStore.save(token, model);

    const senderId = model.id;


    const users = await pb.collection('users').getFullList();
    const user = users.find(user => user.username === receiver);

    if (!user || user === undefined) {
        throw new Error('Utilisateur introuvable');
    }

    const data = {
        "sender": senderId,
        "receiver": user.id,
        "status": "pending"
    };

    try {
        const created = await pb.collection('friendships').create(data);
        return await pb.collection('friendships').getOne(created.id, { expand: 'receiver,sender' });
    } catch (error) {
        console.error(error);
        throw new Error('Une erreur est survenue');
    }
}

export async function acceptFriendship(id: string) {
    const cookie = (await cookies()).get('pb_auth');

    if (!cookie) {
        throw new Error('Tu n\'es pas connecté');
    }

    const { token, model } = JSON.parse(cookie.value);
    if (isDemoAccount(model)) {
        throw new Error(DEMO_DENIED_MESSAGE);
    }
    pb.authStore.save(token, model);

    try {
        await pb.collection('friendships').update(id, { status: 'accepted' });
    } catch (error) {
        console.error(error);
    }
}

export async function deleteFriendship(id: string) {
    const cookie = (await cookies()).get('pb_auth');

    if (!cookie) {
        throw new Error('Tu n\'es pas connecté');
    }

    const { token, model } = JSON.parse(cookie.value);
    if (isDemoAccount(model)) {
        throw new Error(DEMO_DENIED_MESSAGE);
    }
    pb.authStore.save(token, model);

    try {
        await pb.collection('friendships').delete(id);
    } catch (error) {
        console.error(error);
    }
}
