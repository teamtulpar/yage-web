import { Image as ImageIcon } from "lucide-react";

export default function EventCoverPlaceholder() {
    return (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-brand-surface-lighter to-brand-bg text-brand-muted">
            <ImageIcon size={28} aria-hidden="true" />
            <span className="text-xs font-medium">Etkinlik görseli yok</span>
        </div>
    );
}
