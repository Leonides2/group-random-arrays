"use client";

import GroupOrganizer from "@/components/GroupOrganizer";
import { ElementsContext } from "@/context/ElementsContext";
import { Trash } from "lucide-react";
import { useContext } from "react";

export default function Home() {

  const { elements, setElements, ordedElements, generateOrderedElements, setOrdedElements } = useContext(ElementsContext)!;

  return (
    <div className="w-full bg-zinc-50 dark:bg-black relative">
      <div className="fixed inset-0 z-1 pointer-events-none">
        <div className="absolute bottom-0 left-0 box"></div>
        <div className="absolute top-0 right-0 circle"></div>
        <div className="absolute bottom-0 right-0 triangle"></div>
      </div>

      <div className="fixed inset-0 z-10 bg-linear-to-br from-blue-50/50 to-purple-50/50 dark:from-blue-900/50 dark:to-purple-900/50 backdrop-blur-md" />

      <div className="relative z-50 w-full flex flex-col items-center justify-center min-h-screen py-12 px-4"
        onAuxClick={(e) => e.preventDefault()}
      >
        {elements.length === 0 ? (
          <div className="w-full max-w-3xl flex justify-start">
            <h1 className="text-2xl font-light text-gray-900 dark:text-white text-start mb-4 z-40" unselectable="on" suppressContentEditableWarning={true}>Inserte los elementos para agrupar</h1>
          </div>
        ) : (
          <GroupOrganizer groups={elements} key={elements.length}/>
        )}

        <div className="w-full md:max-w-3xl flex justify-center gap-2 mt-4 flex-wrap">
          <button className="button md:flex-3" onClick={() => setElements([...elements, []])}
            onAuxClick={(e) => e.preventDefault()}>
            {elements.length === 0 ? "Empezar" : "Agregar nuevo grupo"}
          </button>
          <button className="button md:flex-1" onClick={generateOrderedElements}>
            Generar ordenados
          </button>
        </div>

        {(ordedElements != undefined && ordedElements.length > 0) && (
          <>
          <div className="flex gap-4 md:max-w-[60%] max-w-[95%] justify-between items-center flex-wrap w-full z-50 mt-8">
            <h2 className="text-xl font-light text-gray-900 dark:text-white text-start mb-4 z-40" unselectable="on" suppressContentEditableWarning={true}>Elementos ordenados</h2>
            <button className="button flex gap-2 h-10 p-2! items-center justify-center" onClick={() => setOrdedElements([])}>
              <Trash />
              Limpiar
            </button>
          </div>
           <GroupOrganizer groups={ordedElements} key={ordedElements.length + "_ordered"} readonly/>
          </>
        )}

      </div>
    </div>
  );
}
