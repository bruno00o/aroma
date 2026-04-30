'use client'

import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useActionState, useEffect, useState } from "react";
import { updateProfile } from "@/app/lib/actions";
import { useFormStatus } from "react-dom";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, Loader2 } from "lucide-react";
import { useIsDemo } from "../../contexts/demo-context";

interface GlobalSettingsProps {
    username: string;
    first_name: string;
    name: string;
}

function SubmitButton({ enabled }: { enabled: boolean }) {
    const { pending } = useFormStatus();

    return (
        <>
            {pending ? (
                <Button disabled>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Une seconde...
                </Button>
            ) : (
                <Button type="submit" disabled={!enabled}>
                    Sauvegarder
                </Button>
            )}
        </>
    );
}


export function GlobalSettings({ model }: { model: GlobalSettingsProps }) {
    const isDemo = useIsDemo();
    const [enabled, setEnabled] = useState(false);
    const [result, dispatch] = useActionState(updateProfile, undefined);

    const [formData, setFormData] = useState({
        username: model.username,
        first_name: model.first_name,
        name: model.name,
    });

    useEffect(() => {
        const isChanged =
            formData.username !== model.username ||
            formData.first_name !== model.first_name ||
            formData.name !== model.name;
        setEnabled(isChanged && !isDemo);
    }, [formData, model, isDemo]);

    useEffect(() => {
        if (result?.success && result.data) {
            Object.assign(model, result.data);

            setFormData({
                username: result.data.username,
                first_name: result.data.first_name,
                name: result.data.name,
            });

            setEnabled(false);
        }
    }, [result, model]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <Card>
            <form action={dispatch}>
                <CardHeader>
                    <CardTitle>Informations générales</CardTitle>
                    <CardDescription>
                        Quelques paramètres généraux pour ton compte Aroma
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="username">Nom d&apos;utilisateur</Label>
                        <Input
                            id="username"
                            name="username"
                            placeholder="Nom d'utilisateur"
                            value={formData.username}
                            onChange={handleInputChange}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="first_name">Prénom</Label>
                        <Input
                            id="first_name"
                            name="first_name"
                            placeholder="Prénom"
                            value={formData.first_name}
                            onChange={handleInputChange}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="name">Nom</Label>
                        <Input
                            id="name"
                            name="name"
                            placeholder="Nom"
                            value={formData.name}
                            onChange={handleInputChange}
                        />
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col items-start gap-4 border-t px-6 py-4">
                    <SubmitButton enabled={enabled} />
                    {result && result.message &&
                        <Alert variant={result.success ? "default" : "destructive"}>
                            <AlertCircle className="h-4 w-4" />
                            <AlertTitle>{result.success ? "Succès" : "Erreur"}</AlertTitle>
                            <AlertDescription>{result.message}</AlertDescription>
                        </Alert>
                    }
                </CardFooter>
            </form>
        </Card>
    );
}