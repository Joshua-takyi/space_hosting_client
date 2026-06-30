import { Loading03Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export default function Loader({ size = 24 }: { size?: number }) {
    return (
        <div className="flex items-center justify-center w-full h-full">
            <HugeiconsIcon icon={Loading03Icon} size={size} className="animate-spin" />
        </div>
    );
}
