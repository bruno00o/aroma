'use client'

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Share, Plus } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
    readonly platforms: string[];
    readonly userChoice: Promise<{
        outcome: 'accepted' | 'dismissed';
        platform: string;
    }>;
    prompt(): Promise<void>;
}

export default function InstallPrompt() {
    const [isIOS, setIsIOS] = useState(false);
    const [isStandalone, setIsStandalone] = useState(false);
    const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
    const [isInstallable, setIsInstallable] = useState(false);

    useEffect(() => {
        const handleBeforeInstallPrompt = (e: BeforeInstallPromptEvent) => {
            e.preventDefault();
            setDeferredPrompt(e);
            setIsInstallable(true);
        };

        setIsIOS(
            /iPad|iPhone|iPod/.test(navigator.userAgent) && !('MSStream' in window)
        );

        setIsStandalone(window.matchMedia('(display-mode: standalone)').matches);
        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt as EventListener);

        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt as EventListener);
        };
    }, []);

    const handleInstallClick = async (): Promise<void> => {
        if (!deferredPrompt) return;

        try {
            await deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;

            if (outcome === 'accepted') {
                setIsInstallable(false);
            }
        } catch (error) {
            console.error('Error during installation:', error);
        } finally {
            setDeferredPrompt(null);
        }
    };

    if (isStandalone) {
        return null;
    }

    if (!isIOS && !isInstallable) {
        return null;
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    Installer l&apos;application Aroma
                </CardTitle>
                <CardDescription>
                    Installe l&apos;application Aroma sur votre appareil pour une meilleure expérience !
                </CardDescription>
            </CardHeader>
            {isIOS ? (
                <CardContent>
                    <div className="space-y-4">
                        <p>
                            Pour installer l&apos;application Aroma sur ton appareil iOS, suis les étapes suivantes :
                        </p>
                        <ol className="list-decimal space-y-1">
                            <li className="flex items-center gap-2">
                                <span>1. Clique sur le bouton de partage</span>
                                <Share className="w-4 h-4" />
                            </li>
                            <li className="flex items-center gap-2">
                                <span>2. Clique sur &quot;Ajouter à l&apos;écran d&apos;accueil&quot;</span>
                                <Plus className="w-4 h-4" />
                            </li>
                        </ol>
                    </div>
                </CardContent>
            ) : (
                <>
                    <CardContent>
                        <p>
                            Pour installer l&apos;application Aroma sur ton appareil, clique sur le bouton ci-dessous.
                        </p>
                    </CardContent>
                    <CardFooter>
                        <Button onClick={handleInstallClick}>
                            Ajouter à l&apos;écran d&apos;accueil
                        </Button>
                    </CardFooter>
                </>
            )}
        </Card>
    );
}
