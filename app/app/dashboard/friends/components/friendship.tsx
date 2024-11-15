"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { UserPlus, CircleUser, MoreHorizontal, Trash2, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useState } from "react"
import { RecordModel } from "pocketbase"
import Link from "next/link"
import { useRouter } from 'next/navigation'
import { acceptFriendship, deleteFriendship, friendRequest } from "@/app/lib/actions"
import { useFriends } from "../../contexts/friends-context"

interface UserProfileProps {
    user: {
        id: string
        username: string
        first_name: string
        name: string
    }
    avatar?: string
    isLink?: boolean
}

const UserProfile = ({ user, avatar, isLink = false }: UserProfileProps) => {
    const ProfileContent = () => (
        <div className="flex items-center gap-3 h-12">
            <Avatar className="h-12 w-12 shrink-0">
                <AvatarImage src={avatar} />
                <AvatarFallback>
                    <CircleUser className="h-6 w-6" />
                </AvatarFallback>
            </Avatar>
            <div className="flex flex-col justify-center min-w-0">
                <h3 className="text-lg leading-tight font-medium truncate">
                    {user.username}
                </h3>
                <p className="text-sm text-muted-foreground leading-tight truncate">
                    {user.first_name} {user.name}
                </p>
            </div>
        </div>
    )

    if (isLink) {
        return (
            <Link href={`/dashboard/friends/${user.id}`} className="min-w-0 flex-1">
                <ProfileContent />
            </Link>
        )
    }

    return <div className="min-w-0 flex-1"><ProfileContent /></div>
}

interface FriendshipProps {
    friendship: RecordModel
    type: 'friend' | 'pending' | 'request' | 'diff'
}

export function Friendship({ friendship, type }: FriendshipProps) {
    const { acceptedFriends, removeAcceptedFriend, removePendingFriend, addPendingFriend, removeRequest, addAcceptedBy, removeAcceptedBy } = useFriends()
    const [open, setOpen] = useState(false)
    const router = useRouter()

    const displayUser = type === 'request' || type === 'diff'
        ? friendship.expand!.sender
        : friendship.expand!.receiver

    const handleViewProfile = () => {
        router.push(`/dashboard/friends/${displayUser.id}`)
        setOpen(false)
    }

    const handleViewCalendar = () => {
        router.push(`/dashboard/friends/${displayUser.id}/calendar`)
        setOpen(false)
    }

    const handleDeleteFriend = async () => {
        await deleteFriendship(friendship.id)
        setOpen(false)
        if (type === 'friend') {
            removeAcceptedFriend(friendship)
        }
        if (type === 'pending') {
            removePendingFriend(friendship)
        }
        if (type === 'request') {
            removeRequest(friendship)
        }
        if (type === 'diff') {
            removeAcceptedBy(friendship)
        }
    }

    const handleAcceptFriendship = async () => {
        await acceptFriendship(friendship.id)
        setOpen(false)
        if (type === 'request') {
            removeRequest(friendship)
            if (!acceptedFriends.some(f => f.sender === friendship.receiver && f.receiver === friendship.sender)) {
                addAcceptedBy(friendship)
            }
        }
    }

    const handleAddFriend = async () => {
        await friendRequest(displayUser.username)
        setOpen(false)
        if (type === 'diff') {
            removeAcceptedBy(friendship)
            addPendingFriend(friendship)
        }
    }

    return (
        <div key={friendship.id} className="flex items-center gap-2 w-full">
            <UserProfile
                user={displayUser}
                avatar={friendship.avatar}
                isLink={type === 'friend'}
            />
            <AlertDialog>
                <DropdownMenu open={open} onOpenChange={setOpen}>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-12 w-12 shrink-0 flex items-center justify-center"
                        >
                            <MoreHorizontal className="h-5 w-5" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-[200px]">
                        <DropdownMenuGroup>
                            {type === 'friend' && (
                                <>
                                    <DropdownMenuItem onSelect={handleViewProfile}>
                                        Voir son profil
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onSelect={handleViewCalendar}>
                                        Voir son emploi du temps
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <AlertDialogTrigger asChild>
                                        <DropdownMenuItem className="flex items-center gap-2 text-red-600">
                                            <Trash2 className="h-4 w-4" />
                                            Supprimer l&apos;ami
                                        </DropdownMenuItem>
                                    </AlertDialogTrigger>
                                </>
                            )}
                            {type === 'pending' && (
                                <AlertDialogTrigger asChild>
                                    <DropdownMenuItem className="flex items-center gap-2 text-red-600">
                                        <Trash2 className="h-4 w-4" />
                                        Annuler la demande
                                    </DropdownMenuItem>
                                </AlertDialogTrigger>
                            )}
                            {type === 'request' && (
                                <>
                                    <DropdownMenuItem onSelect={handleAcceptFriendship} className="flex items-center gap-2 text-green-600">
                                        <Check className="h-4 w-4" />
                                        Accepter la demande
                                    </DropdownMenuItem>
                                    <AlertDialogTrigger asChild>
                                        <DropdownMenuItem className="flex items-center gap-2 text-red-600">
                                            <X className="h-4 w-4" />
                                            Refuser la demande
                                        </DropdownMenuItem>
                                    </AlertDialogTrigger>
                                </>
                            )}
                            {type === 'diff' && (
                                <>
                                    <DropdownMenuItem onSelect={handleAddFriend} className="flex items-center gap-2 text-green-600">
                                        <UserPlus className="h-4 w-4" />
                                        L&apos;ajouter en retour
                                    </DropdownMenuItem>
                                    <AlertDialogTrigger asChild>
                                        <DropdownMenuItem className="flex items-center gap-2 text-red-600">
                                            <Trash2 className="h-4 w-4" />
                                            Bloquer l&apos;utilisateur
                                        </DropdownMenuItem>
                                    </AlertDialogTrigger>
                                </>
                            )}
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </DropdownMenu>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Es-tu sûr de vouloir supprimer cette relation ?</AlertDialogTitle>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDeleteFriend}>
                            Supprimer
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}