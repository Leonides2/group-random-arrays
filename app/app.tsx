"use client";

import { ElementsContextProvider } from "../context/ElementsContextProvider";

const App = ({ children }: { children: React.ReactNode }) => {
    return (
        <ElementsContextProvider>
            {children}
        </ElementsContextProvider>
    );
};

export default App;