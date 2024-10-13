'use client'

import React, { createContext, useContext, ReactNode } from "react";
import { Calendar, CalendarApprenticeEventType, CalendarSchoolEvent } from "@/types";

interface PreCalculatedData {
    mergedCalendars: Calendar;
    currentCourse: CalendarSchoolEvent | null;
    nextCourse: CalendarSchoolEvent | null;
    currentPeriod: CalendarApprenticeEventType | null;
    nextCompanyDay: Date | null;
    nextSchoolDay: Date | null;
}

interface CalendarsContextType {
    calendars: Calendar[];
    preCalculatedData: PreCalculatedData;
    isApprentice: boolean;
}

const CalendarsContext = createContext<CalendarsContextType | null>(null);

export function useCalendars() {
    const context = useContext(CalendarsContext);
    if (!context) {
        throw new Error("useCalendars must be used within a CalendarsProvider");
    }
    return context;
}

interface CalendarsProviderProps {
    calendars: Calendar[];
    preCalculatedData: PreCalculatedData;
    isApprentice: boolean;
    children: ReactNode;
}

export function CalendarsProvider({ calendars, preCalculatedData, isApprentice, children }: CalendarsProviderProps) {
    return (
        <CalendarsContext.Provider value={{ calendars, preCalculatedData, isApprentice }}>
            {children}
        </CalendarsContext.Provider>
    );
}
