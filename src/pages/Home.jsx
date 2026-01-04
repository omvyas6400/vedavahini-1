import React from 'react';
import Hero from '../components/Hero';
import PageSection from '../components/PageSection';
import TrustIndicators from '../components/TrustIndicators';
import StatsBar from '../components/StatsBar';
import FeaturedPoojas from '../components/FeaturedPoojas';
import HowItWorks from '../components/HowItWorks';
import PriestSpotlight from '../components/PriestSpotlight';
import DailyRecommendation from '../components/DailyRecommendation';
import FestivalCalendar from '../components/FestivalCalendar'; // New
import EducationSection from '../components/EducationSection'; // New
import TestimonialHighlight from '../components/TestimonialHighlight';
import WhyChooseUs from '../components/WhyChooseUs';

const Home = () => {
    return (
        <>
            <Hero />
            <PageSection delay={0.2}>
                <StatsBar />
            </PageSection>
            <PageSection>
                <TrustIndicators />
            </PageSection>
            <PageSection>
                <FeaturedPoojas />
            </PageSection>

            {/* New Festival Calendar */}
            <PageSection>
                <div className="container">
                    <FestivalCalendar />
                </div>
            </PageSection>

            <PageSection>
                <HowItWorks />
            </PageSection>
            <PageSection>
                <PriestSpotlight />
            </PageSection>
            <PageSection>
                <DailyRecommendation />
            </PageSection>

            {/* New Education Section */}
            <PageSection>
                <EducationSection />
            </PageSection>

            <PageSection>
                <TestimonialHighlight />
            </PageSection>
            <PageSection>
                <WhyChooseUs />
            </PageSection>
        </>
    );
};

export default Home;
