

const GroupItem = ({ children }: { children: React.ReactNode }) => {
    return <div className="md:flex items-center gap-2 md:flex-wrap max-md:grid max-md:grid-cols-[1fr_auto]">
        {children}
    </div>
};

export default GroupItem;