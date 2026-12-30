import type { ReactNode } from "react";

interface ToggleButtonProps {
    enabled: boolean;
    icon: ReactNode;
    onClick: () => void;
}

export default function ToggleButton({
    enabled,
    icon,
    onClick,
}: ToggleButtonProps) {
    const color = enabled ? "bg-primary text-white" : "bg-secondary";

    return (
        <div className="w-14 h-15 flex items-end">
            <button
                onClick={onClick}
                className={`transition-[padding,box-shadow,color,background-color,border-color] duration-150 ease-out rounded-xl p-4 pb-5 ${color} shadow-3d active:pb-4 active:shadow-none`}
            >
                {icon}
            </button>
        </div>
    );
}
