import { useAuthStore } from "@/store";
import type { VenueResponse } from "@/types";
import { Calendar03Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { format } from "date-fns";
import { useState } from "react";
import { AuthDialog } from "../auth/auth-dialog";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogDescription } from "../ui/dialog";

export default function AboutHost({ host }: { host: VenueResponse }) {
    const [isOpen, setIsOpen] = useState(false);
    const [showAuth, setShowAuth] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const user = useAuthStore((s) => s.user);

    const handleContactHost = () => {
        if (!user) {
            setShowAuth(true);
            return;
        }
        setIsOpen(true);
    };
    return (
        <section className="space-y-4">
            <h2 className="text-lg font-semibold">About the host</h2>

            <div className="flex items-start gap-4">
                <img src={host.host_avatar_url} alt={host.host_name} className="size-14 rounded-full object-cover shrink-0" />

                <div className="space-y-0.5 min-w-0">
                    <p className="font-semibold leading-tight">{host.host_name}</p>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <HugeiconsIcon icon={Calendar03Icon} size={13} className="shrink-0" />
                        <span>Hosting since {format(host.host_joined_at, "MMM yyyy")}</span>
                    </div>
                </div>
            </div>

            {host.host_bio && <p className="text-sm text-muted-foreground leading-relaxed">{host.host_bio}</p>}
            <div className="flex items-center gap-2">
                <Button onClick={handleContactHost}>Contact Host</Button>
                <Button variant="outline" onClick={() => setShowProfile(true)}>
                    View Profile
                </Button>
            </div>
            {showAuth && <AuthDialog isOpen={showAuth} onOpenChange={setShowAuth} defaultTab="login" />}
            {isOpen && (
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogContent>
                        <p>contact host</p>
                    </DialogContent>
                </Dialog>
            )}
            {showProfile && (
                <Dialog open={showProfile} onOpenChange={setShowProfile}>
                    <DialogContent>
                        <DialogDescription>
                            <div>
                                <img src={host.host_avatar_url} alt={host.host_name} className="size-14 rounded-full object-cover shrink-0" />

                                <div className="space-y-0.5 min-w-0">
                                    <p className="font-semibold leading-tight">{host.host_name}</p>
                                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                        <HugeiconsIcon icon={Calendar03Icon} size={13} className="shrink-0" />
                                        <span>Hosting since {format(host.host_joined_at, "MMM yyyy")}</span>
                                    </div>
                                </div>
                            </div>
                        </DialogDescription>
                    </DialogContent>
                </Dialog>
            )}
        </section>
    );
}
