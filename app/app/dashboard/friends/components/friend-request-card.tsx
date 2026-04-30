'use client'

import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { friendRequest } from '@/app/lib/actions'
import { useFriends } from '../../contexts/friends-context'
import { useIsDemo } from '../../contexts/demo-context'

export function FriendRequestCard() {
    const [username, setUsername] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const { toast } = useToast()
    const { addPendingFriend } = useFriends()
    const isDemo = useIsDemo()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!username.trim()) return

        setIsLoading(true)

        try {
            const friendship = await friendRequest(username)
            toast({
                title: "Demande envoyée",
                description: `Ta demande d'ami à ${username} a été envoyée avec succès.`,
            })

            addPendingFriend(friendship)
        } catch (error) {
            toast({
                title: "Erreur",
                description: error instanceof Error ? error.message : 'Une erreur est survenue',
                variant: "destructive"
            })
        } finally {
            setIsLoading(false)
            setUsername('')
        }
    }

    return (
        <Card className="w-full">
            <CardHeader className="bg-primary text-primary-foreground rounded-t-lg">
                <CardTitle className="text-xl font-bold flex items-center gap-4">
                    Ajouter un ami
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
                <CardDescription className="mb-4">
                    Ajoutez un ami à partir de son nom d&apos;utilisateur pour lui envoyer une demande.
                </CardDescription>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="username" className="block text-sm font-medium">
                            Nom d&apos;utilisateur
                        </Label>
                        <div className="relative">
                            <Input
                                type="text"
                                id="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="pr-16"
                                placeholder="Entrez le nom d'utilisateur"
                                required
                            />
                        </div>
                    </div>
                    <Button variant='secondary' type="submit" className="w-full" disabled={isLoading || isDemo} title={isDemo ? "Indisponible en mode démo" : undefined}>
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Envoi en cours...
                            </>
                        ) : (
                            'Envoyer la demande d\'ami'
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}