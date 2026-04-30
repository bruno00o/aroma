export const DEMO_EMAIL = 'demo@aroma.app';
export const DEMO_PASSWORD = 'demodemo';

export function isDemoAccount(model: { email?: string } | null | undefined): boolean {
    return model?.email === DEMO_EMAIL;
}
