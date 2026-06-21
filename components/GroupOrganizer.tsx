
import { useContext, useState } from "react";
import GroupContainer from "./GroupContainer";
import { ElementsContext } from "../context/ElementsContext";
import { X } from "lucide-react";
import GroupItem from "./GroupItem";

const GroupOrganizer = ({ groups, readonly = false }: { groups: string[][], readonly?: boolean }) => {
  const { setElements, elements, reorderElements } = useContext(ElementsContext)!;
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handleAddElement = (index: number) => {
    return (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        setElements(elements.map((group, i) =>
          i === index ? [...group, e.currentTarget.value] : group
        ));
        e.currentTarget.value = '';
      }
    };
  };

  const handleDeleteElement = (groupIndex: number, elementIndex: number) => {
    return (e: React.MouseEvent<HTMLButtonElement>) => {
      setElements(elements.map((group, i) =>
        i === groupIndex ? group.filter((_, j) => j !== elementIndex) : group
      ));
    };
  };

  const handleDragStart = (index: number) => (e: React.DragEvent<HTMLDivElement>) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (index: number) => (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverIndex(index);
  };

  const handleDrop = (toIndex: number) => (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (draggedIndex !== null && draggedIndex !== toIndex) {
      reorderElements(draggedIndex, toIndex);
    }

    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };
  return (
    <div className="flex gap-4 md:max-w-[60%] max-w-[95%] flex-wrap w-full z-50">
      {groups.map((group, index) => (
        <GroupContainer
          key={index}
          onDragStart={handleDragStart(index)}
          onDragOver={handleDragOver(index)}
          onDrop={handleDrop(index)}
          onDragEnd={handleDragEnd}
          isDragging={draggedIndex === index}
          isDragOver={dragOverIndex === index}
        >
          <div className="flex items-center justify-between">
            <span unselectable="on">Grupo {index + 1}</span>
            {!readonly && (
              <button className="size-8 button p-2! flex items-center justify-center" onClick={() => setElements(elements.filter((_, i) => i !== index))}>
                <X />
              </button>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <div className="h-px bg-gray-200"></div>
            {group.map((element, elementIndex) => (
              <GroupItem key={elementIndex}>
                <span className="md:grow wrap-break-word w-full">{element}</span>
                {!readonly && (
                  <button className="size-8 button p-2! flex md:shrink-0 items-center justify-center" onClick={handleDeleteElement(index, elementIndex)}>
                    <X />
                  </button>
                )}
              </GroupItem>
            ))}

            {!readonly && (
              <input type="text" placeholder="Agregar elemento" onKeyDown={handleAddElement(index)} />
            )}
          </div>
        </GroupContainer>
      ))}
    </div>
  );
};

export default GroupOrganizer;