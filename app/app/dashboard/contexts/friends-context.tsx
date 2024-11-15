'use client'

import { RecordModel } from "pocketbase";
import React, { createContext, useContext, ReactNode, useState } from "react";

interface FriendsContextType {
    acceptedFriends: RecordModel[];
    pendingFriends: RecordModel[];
    requests: RecordModel[];
    acceptedBy: RecordModel[];
    removeAcceptedFriend: (friendship: RecordModel) => void;
    addAcceptedFriend: (friendship: RecordModel) => void;
    removePendingFriend: (friendship: RecordModel) => void;
    addPendingFriend: (friendship: RecordModel) => void;
    removeRequest: (friendship: RecordModel) => void;
    removeAcceptedBy: (friendship: RecordModel) => void;
    addAcceptedBy: (friendship: RecordModel) => void;
}

const FriendsContext = createContext<FriendsContextType | null>(null);

export function useFriends() {
    const context = useContext(FriendsContext);
    if (!context) {
        throw new Error("useFriends must be used within a FriendsProvider");
    }
    return context;
}

interface FriendsProviderProps {
    acceptedFriends: RecordModel[];
    pendingFriends: RecordModel[];
    requests: RecordModel[];
    acceptedBy: RecordModel[];
    children: ReactNode;
}

export function FriendsProvider({
    acceptedFriends,
    pendingFriends,
    requests,
    acceptedBy,
    children
}: FriendsProviderProps) {
    const [acceptedFriendsState, setAcceptedFriends] = useState<RecordModel[]>(acceptedFriends);
    const [pendingFriendsState, setPendingFriends] = useState<RecordModel[]>(pendingFriends);
    const [requestsState, setRequests] = useState<RecordModel[]>(requests);
    const [acceptedByState, setAcceptedBy] = useState<RecordModel[]>(acceptedBy);

    const removeAcceptedFriend = (friendship: RecordModel) => {
        const newAcceptedFriends = acceptedFriendsState.filter(friend => friend.id !== friendship.id);
        setAcceptedFriends(newAcceptedFriends);
    }

    const addAcceptedFriend = (friendship: RecordModel) => {
        setAcceptedFriends([...acceptedFriendsState, friendship]);
    }

    const removePendingFriend = (friendship: RecordModel) => {
        const newPendingFriends = pendingFriendsState.filter(friend => friend.id !== friendship.id);
        setPendingFriends(newPendingFriends);
    }

    const addPendingFriend = (friendship: RecordModel) => {
        setPendingFriends([...pendingFriendsState, friendship]);
    }

    const removeRequest = (friendship: RecordModel) => {
        const newRequests = requestsState.filter(friend => friend.id !== friendship.id);
        setRequests(newRequests);
    }

    const removeAcceptedBy = (friendship: RecordModel) => {
        const newAcceptedBy = acceptedByState.filter(friend => friend.id !== friendship.id);
        setAcceptedBy(newAcceptedBy);
    }

    const addAcceptedBy = (friendship: RecordModel) => {
        setAcceptedBy([...acceptedByState, friendship]);
    }

    return (
        <FriendsContext.Provider value={
            {
                acceptedFriends: acceptedFriendsState,
                pendingFriends: pendingFriendsState,
                requests: requestsState,
                acceptedBy: acceptedByState,
                removeAcceptedFriend,
                addAcceptedFriend,
                removePendingFriend,
                addPendingFriend,
                removeRequest,
                removeAcceptedBy,
                addAcceptedBy
            }}>
            {children}
        </FriendsContext.Provider>
    );
}