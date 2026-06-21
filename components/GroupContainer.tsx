interface GroupContainerProps {
  children: React.ReactNode;
  onDragStart?: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragOver?: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop?: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragEnd?: (e: React.DragEvent<HTMLDivElement>) => void;
  isDragging?: boolean;
  isDragOver?: boolean;
}

const GroupContainer = ({ 
  children, 
  onDragStart, 
  onDragOver, 
  onDrop, 
  onDragEnd,
  isDragging,
  isDragOver 
}: GroupContainerProps) => {
  const dragOverClass = isDragOver ? 'ring-2 ring-blue-400 scale-105' : '';
  const draggingClass = isDragging ? 'opacity-50 cursor-grabbing' : 'cursor-grab';
  
  return (
    <div 
      className={`app-container min-w-0 w-full sm:min-w-44 sm:w-auto p-4 grow shrink transition-all duration-200 ease-in-out ${dragOverClass} ${draggingClass}`}
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
    >
      <div className="flex flex-col gap-2 w-full relative h-full cursor-default">
        {children}
      </div>
    </div>
  );
};

export default GroupContainer;