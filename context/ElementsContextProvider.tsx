
import { ElementsContext } from "./ElementsContext";
import { useState } from "react";

export const ElementsContextProvider = ({ children }: { children: React.ReactNode }) => {
    const [elements, setElements] = useState<string[][]>([]);
    const [ordedElements, setOrdedElements] = useState<string[][]>([]);

    const reorderElements = (fromIndex: number, toIndex: number) => {
        const newElements = [...elements];
        const [movedGroup] = newElements.splice(fromIndex, 1);
        newElements.splice(toIndex, 0, movedGroup);
        setElements(newElements);
    };

    const generateOrderedElements = () => {
        const newOrdered = elements.map(group => {
            const shuffled = [...group].sort(() => Math.random() - 0.5);
            return shuffled;
        });
        setOrdedElements(newOrdered);
    }

    return (
        <ElementsContext.Provider value={{ elements, setElements, reorderElements, ordedElements, generateOrderedElements, setOrdedElements }}>
            {children}
        </ElementsContext.Provider>
    );
};