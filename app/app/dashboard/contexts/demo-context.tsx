'use client'

import { createContext, useContext, ReactNode } from "react";

const DemoContext = createContext<boolean>(false);

export function useIsDemo() {
    return useContext(DemoContext);
}

export function DemoProvider({ isDemo, children }: { isDemo: boolean; children: ReactNode }) {
    return <DemoContext.Provider value={isDemo}>{children}</DemoContext.Provider>;
}
