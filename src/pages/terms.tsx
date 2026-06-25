export default function TermsPage() {
    return (
        <div className="max-w-3xl mx-auto px-4 py-16">
            <h1 className="text-3xl font-semibold mb-2">Terms of Service</h1>
            <p className="text-sm text-muted-foreground mb-10">Last updated: June 20, 2026</p>

            <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8 text-[15px] leading-relaxed">
                <section>
                    <h2 className="text-xl font-semibold mb-3">1. Acceptance of Terms</h2>
                    <p>
                        By accessing or using SpaceBook (&ldquo;the Platform&rdquo;), you agree to be bound by these Terms of Service
                        (&ldquo;Terms&rdquo;). If you do not agree, do not use the Platform. SpaceBook Technologies (&ldquo;we&rdquo;,
                        &ldquo;us&rdquo;, &ldquo;our&rdquo;) operates the Platform, which connects event space hosts with guests looking to book
                        venues.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">2. Eligibility</h2>
                    <p>
                        You must be at least 18 years old and capable of forming a binding contract to use SpaceBook. By registering, you confirm that
                        all information you provide is accurate and up to date.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">3. Account Responsibilities</h2>
                    <p>
                        You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under
                        your account. Notify us immediately at{" "}
                        <a href="mailto:support@spacebook.gh" className="text-primary hover:underline">
                            support@spacebook.gh
                        </a>{" "}
                        if you suspect unauthorized use.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">4. Bookings and Payments</h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>
                            All bookings are subject to host approval unless the venue offers instant booking. A booking is only confirmed once you
                            receive a confirmation notification.
                        </li>
                        <li>
                            All payments are processed securely through Paystack. SpaceBook retains a platform commission (currently 10%) on each
                            completed booking.
                        </li>
                        <li>Host payouts are released after the event ends, subject to a 48-hour dispute window.</li>
                        <li>
                            All prices on the Platform are displayed in Ghana Cedis (GHS). SpaceBook is not responsible for foreign exchange
                            differences.
                        </li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">5. Cancellations and Refunds</h2>
                    <p>
                        Refunds are governed by the cancellation policy set by the host (Flexible, Moderate, Strict, or Non-Refundable) and displayed
                        on each venue listing before you book. Refund calculations are based on the time remaining before the event start time. No
                        refunds are issued for no-shows.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">6. Host Obligations</h2>
                    <p>
                        Hosts must ensure their listings are accurate, their venues comply with all applicable laws and regulations, and they honour
                        confirmed bookings. Repeated cancellations or fraudulent listings may result in account suspension.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">7. Prohibited Conduct</h2>
                    <p>You may not use SpaceBook to:</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Post false, misleading, or fraudulent listings.</li>
                        <li>Circumvent the Platform to conduct off-platform transactions.</li>
                        <li>Harass, threaten, or harm other users.</li>
                        <li>Upload illegal content or violate any applicable law.</li>
                        <li>Attempt to reverse-engineer, scrape, or interfere with the Platform.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">8. Intellectual Property</h2>
                    <p>
                        All content on the Platform (excluding user-submitted content) is owned by SpaceBook Technologies. You may not reproduce,
                        distribute, or create derivative works without our written consent. By submitting content (photos, descriptions), you grant
                        SpaceBook a non-exclusive licence to use it for operating and promoting the Platform.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">9. Limitation of Liability</h2>
                    <p>
                        SpaceBook is a marketplace and is not responsible for the condition of venues, the conduct of hosts or guests, or any damages
                        arising from a booking. To the maximum extent permitted by law, our liability is limited to the fees you paid for the specific
                        booking giving rise to the claim.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">10. Disputes</h2>
                    <p>
                        Disputes between guests and hosts should first be reported through our platform support. We reserve the right to make final
                        decisions on disputes where mediation fails. These Terms are governed by the laws of the Republic of Ghana.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">11. Changes to Terms</h2>
                    <p>
                        We may update these Terms at any time. Continued use of the Platform after changes are posted constitutes acceptance of the
                        new Terms. We will notify registered users by email for material changes.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">12. Contact</h2>
                    <p>
                        For questions about these Terms, contact us at{" "}
                        <a href="mailto:support@spacebook.gh" className="text-primary hover:underline">
                            support@spacebook.gh
                        </a>
                        .
                    </p>
                </section>
            </div>
        </div>
    );
}
