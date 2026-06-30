export default function KeyAndValues({ k, value }: { k: string; value: React.ReactNode }) {
    return (
        <section>
            <div className="grid md:grid-cols-6 grid-cols-1 ">
                <div className="col-span-2 font-semibold text-2xl">{k}</div>
                <div className="col-span-4">{value}</div>
            </div>
        </section>
    );
}
