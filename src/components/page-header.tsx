export default function PageHeader({ title, description, action }: { title: string; description: string; action?: React.ReactNode }) {
    return (
        <div className="flex justify-between items-end">
            <div>
                <h1 className="text-[clamp(1rem,5vw,2rem)] font-normal tracking-tight">{title}</h1>
                <p className="text-xs text-muted-foreground">{description}</p>
            </div>
            {action}
        </div>
    );
}
