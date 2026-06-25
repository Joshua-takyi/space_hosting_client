export default function PrivacyPage() {
    return (
        <div className="max-w-3xl mx-auto px-4 py-16">
            <h1 className="text-3xl font-semibold mb-2">Privacy Policy</h1>
            <p className="text-sm text-muted-foreground mb-10">Last updated: June 20, 2026</p>

            <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8 text-[15px] leading-relaxed">
                <section>
                    <h2 className="text-xl font-semibold mb-3">1. Introduction</h2>
                    <p>
                        SpaceBook Technologies (&ldquo;SpaceBook&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) respects your privacy
                        and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, share, and
                        safeguard data when you use our event venue booking platform.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">2. Information We Collect</h2>
                    <p>We collect the following categories of information:</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>
                            <strong>Account information:</strong> Full name, email address, phone number, date of birth, city, and country when you
                            register.
                        </li>
                        <li>
                            <strong>Profile data:</strong> Avatar image, bio, and notification preferences you set.
                        </li>
                        <li>
                            <strong>Booking and transaction data:</strong> Details of bookings you make or host, including dates, amounts, payment
                            references, and cancellation history.
                        </li>
                        <li>
                            <strong>Payout account data (hosts):</strong> Bank account number, mobile money number, and bank codes provided to receive
                            payouts. These are transmitted to and stored by Paystack.
                        </li>
                        <li>
                            <strong>Venue data (hosts):</strong> Venue name, description, location, photos, and documents submitted for verification.
                        </li>
                        <li>
                            <strong>Usage data:</strong> Pages visited, searches performed, time spent, and device information collected automatically
                            via logs.
                        </li>
                        <li>
                            <strong>Communications:</strong> Messages exchanged with hosts or guests through the in-platform messaging system.
                        </li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">3. How We Use Your Information</h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>To create and manage your account and bookings.</li>
                        <li>To process payments and issue payouts to hosts through Paystack.</li>
                        <li>To send transactional emails (booking confirmations, payment receipts, reminders).</li>
                        <li>To send in-app and push notifications about your bookings and activity.</li>
                        <li>To moderate content, resolve disputes, and prevent fraud.</li>
                        <li>To improve the Platform through analytics and usage insights.</li>
                        <li>To comply with legal obligations.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">4. Sharing Your Information</h2>
                    <p>We share your information only in the following circumstances:</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>
                            <strong>With hosts or guests:</strong> Your name and contact preferences are shared with the counterparty on a booking so
                            they can coordinate.
                        </li>
                        <li>
                            <strong>With Paystack:</strong> Payment and payout account data is transmitted to Paystack to process transactions.
                            Paystack&apos;s own privacy policy applies to data they hold.
                        </li>
                        <li>
                            <strong>With Cloudinary:</strong> Media files (photos, videos, documents) are stored and delivered via Cloudinary&apos;s
                            CDN.
                        </li>
                        <li>
                            <strong>With Resend:</strong> Your email address is used to deliver transactional emails through Resend.
                        </li>
                        <li>
                            <strong>For legal compliance:</strong> If required by law, court order, or government authority.
                        </li>
                    </ul>
                    <p className="mt-3">We do not sell your personal information to third parties.</p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">5. Data Retention</h2>
                    <p>
                        We retain your account data for as long as your account is active. If you delete your account, we remove your personal profile
                        data within 30 days, but may retain transaction records for up to 7 years for legal and accounting purposes.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">6. Security</h2>
                    <p>
                        We use industry-standard security measures including HTTPS encryption, bcrypt password hashing, JWT token rotation, and
                        Redis-based token revocation. No system is 100% secure; please use a strong unique password and enable email verification on
                        your account.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">7. Your Rights</h2>
                    <p>You have the right to:</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Access the personal data we hold about you.</li>
                        <li>Correct inaccurate information through your account settings.</li>
                        <li>Delete your account and associated personal data.</li>
                        <li>Object to or restrict how we process your data.</li>
                    </ul>
                    <p className="mt-3">
                        To exercise these rights, contact us at{" "}
                        <a href="mailto:privacy@spacebook.gh" className="text-primary hover:underline">
                            privacy@spacebook.gh
                        </a>
                        . We will respond within 30 days.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">8. Cookies and Tracking</h2>
                    <p>
                        We use HttpOnly cookies for authentication sessions. We do not use third-party advertising cookies. If we introduce analytics
                        tools in the future, we will update this policy and request your consent where required.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">9. Children</h2>
                    <p>
                        SpaceBook is not directed at children under 18. We do not knowingly collect data from anyone under 18. If you believe a minor
                        has registered, please contact us and we will remove the account promptly.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">10. Changes to This Policy</h2>
                    <p>
                        We may update this Privacy Policy from time to time. Material changes will be communicated by email and by a notice on the
                        Platform. Continued use of SpaceBook after changes take effect constitutes your acceptance.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3">11. Contact Us</h2>
                    <p>
                        For privacy-related queries, contact{" "}
                        <a href="mailto:privacy@spacebook.gh" className="text-primary hover:underline">
                            privacy@spacebook.gh
                        </a>
                        . For general support, contact{" "}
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
