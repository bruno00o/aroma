'use client'

import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
} from "@/components/ui/card";
import { Friendship } from "./components/friendship";
import { FriendRequestCard } from "./components/friend-request-card";
import { useFriends } from "../contexts/friends-context";

export default function Friends() {
    const { acceptedFriends, pendingFriends, requests, acceptedBy } = useFriends();

    const diffFriends = acceptedBy.filter(friendship => ![...acceptedFriends, ...pendingFriends].some(f => (
        (f.sender === friendship.receiver && f.receiver === friendship.sender)
    )));

    return (
        <div className="mx-auto flex w-full flex-col flex-wrap items-start justify-center gap-6 sm:flex-row max-w-4xl">
            <div className="grid w-full gap-6 sm:grid-cols-2 lg:max-w-[22rem] lg:grid-cols-1 xl:max-w-[25rem]">
                {acceptedFriends.length > 0 && <Card>
                    <CardHeader className="bg-primary text-primary-foreground rounded-t-lg">
                        <CardTitle className="text-xl font-bold flex items-center gap-4">
                            Amis
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                        <div className="grid gap-6">
                            {acceptedFriends.map(friendship => (
                                <Friendship key={friendship.id} friendship={friendship} type="friend" />
                            ))}
                        </div>
                    </CardContent>
                </Card>}
                {requests.length > 0 && <Card>
                    <CardHeader className="bg-primary text-primary-foreground rounded-t-lg">
                        <CardTitle className="text-xl font-bold flex items-center gap-4">
                            Demandes en attente
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="py-4 px-6">
                        <div className="grid gap-6">
                            {requests.map(friendship => (
                                <Friendship key={friendship.id} friendship={friendship} type="request" />
                            ))}
                        </div>
                    </CardContent>
                </Card>}
            </div>
            <div className="grid w-full gap-6 sm:grid-cols-2 lg:max-w-[22rem] lg:grid-cols-1 xl:max-w-[25rem]">
                <FriendRequestCard />
                {pendingFriends.length > 0 && <Card>
                    <CardHeader className="bg-primary text-primary-foreground rounded-t-lg">
                        <CardTitle className="text-xl font-bold flex items-center gap-4">
                            Demandes envoyées
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="py-4 px-6">
                        <div className="grid gap-6">
                            {pendingFriends.map(friendship => (
                                <Friendship key={friendship.id} friendship={friendship} type="pending" />
                            ))}
                        </div>
                    </CardContent>
                </Card>}
                {diffFriends.length > 0 && <Card>
                    <CardHeader className="bg-primary text-primary-foreground rounded-t-lg">
                        <CardTitle className="text-xl font-bold flex items-center gap-4">
                            Suis les en retour !
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="py-4 px-6">
                        <div className="grid gap-6">
                            {diffFriends.map(friendship => (
                                <Friendship key={friendship.id} friendship={friendship} type="diff" />
                            ))}
                        </div>
                    </CardContent>
                </Card>}
            </div>
        </div>
    );
}