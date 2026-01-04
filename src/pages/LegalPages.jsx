import React from 'react';
import PageSection from '../components/PageSection';
import { ShieldCheck, Lock, FileText } from 'lucide-react';

const LegalLayout = ({ title, icon: Icon, lastUpdated, children }) => (
    <div className="page-container">
        <PageSection>
            <div className="container" style={{ maxWidth: '800px' }}>
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center p-4 bg-orange-100 rounded-full text-orange-700 mb-6">
                        <Icon size={32} />
                    </div>
                    <h1 className="text-4xl font-serif text-amber-900 mb-4">{title}</h1>
                    <p className="text-amber-800 opacity-70">Last Updated: {lastUpdated}</p>
                </div>

                <div className="prose prose-amber max-w-none bg-white/50 p-8 rounded-2xl border border-orange-100/50">
                    {children}
                </div>
            </div>
        </PageSection>
    </div>
);

export const TermsOfService = () => (
    <LegalLayout title="Terms of Service" icon={FileText} lastUpdated="October 2026">
        <h3>1. Acceptance of Terms</h3>
        <p>By accessing and using Vedavahini, you accept and agree to be bound by the terms and provision of this agreement.</p>

        <h3>2. Service Description</h3>
        <p>Vedavahini provides a platform to connect devotees with Vedic priests for religious services. We act as an intermediary and do not directly provide the priestly services.</p>

        <h3>3. User Conduct</h3>
        <p>Users agree to treat all priests with respect and dignity. Any harassment or inappropriate behavior will result in immediate termination of services.</p>

        <h3>4. Booking & Payments</h3>
        <p>All bookings are subject to confirmation. Dakshina amounts listed include the platform fee and the priest's honorarium.</p>
    </LegalLayout>
);

export const PrivacyPolicy = () => (
    <LegalLayout title="Privacy Policy" icon={Lock} lastUpdated="October 2026">
        <h3>1. Information Collection</h3>
        <p>We collect information necessary to facilitate your bookings, including name, contact details, and address for home rituals.</p>

        <h3>2. Data Usage</h3>
        <p>Your data is used solely for:
            <ul>
                <li>Processing bookings</li>
                <li>Communication regarding your rituals</li>
                <li>Improving our services</li>
            </ul>
        </p>

        <h3>3. Data Protection</h3>
        <p>We implement industry-standard security measures to protect your personal information. We never sell your data to third parties.</p>
    </LegalLayout>
);

export const CancellationPolicy = () => (
    <LegalLayout title="Cancellation Policy" icon={ShieldCheck} lastUpdated="October 2026">
        <h3>1. Cancellation Window</h3>
        <p>You may cancel your booking up to 48 hours before the scheduled time for a full refund.</p>

        <h3>2. Late Cancellations</h3>
        <p>Cancellations made within 24-48 hours of the ritual will incur a 20% administrative fee. Cancellations within 24 hours are non-refundable.</p>

        <h3>3. Rescheduling</h3>
        <p>You may reschedule your ritual once without penalty if done at least 24 hours in advance, subject to priest availability.</p>
    </LegalLayout>
);
