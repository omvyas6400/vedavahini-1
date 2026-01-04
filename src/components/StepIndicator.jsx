import React from 'react';

const StepIndicator = ({ currentStep, totalSteps = 4, labels = [] }) => {
    return (
        <div className="step-indicator-wrapper">
            <div className="progress-bar">
                {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
                    <div key={step} className={`progress-step ${step <= currentStep ? 'active' : ''}`}>
                        <div className="step-dot">{step}</div>
                        {step < totalSteps && (
                            <div className={`step-line ${step < currentStep ? 'filled' : ''}`}></div>
                        )}
                        {labels[step - 1] && (
                            <span className={`step-label ${step === currentStep ? 'active-label' : ''}`}>
                                {labels[step - 1]}
                            </span>
                        )}
                    </div>
                ))}
            </div>

            <style>{`
                .step-indicator-wrapper {
                    width: 100%;
                    padding: 1rem 0;
                }
                .progress-bar {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
                .progress-step {
                    display: flex;
                    align-items: center;
                    position: relative;
                }
                .step-dot {
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    background: #E8D5C4;
                    color: #7D5A3B;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    position: relative;
                    z-index: 2;
                }
                .progress-step.active .step-dot {
                    background: var(--color-primary);
                    color: white;
                    box-shadow: 0 0 0 4px rgba(212, 128, 29, 0.15);
                }
                .step-line {
                    width: 60px;
                    height: 3px;
                    background: #E8D5C4;
                    margin: 0 8px;
                    position: relative;
                    z-index: 1;
                }
                .step-line.filled {
                    background: var(--color-primary);
                }
                
                @media (max-width: 640px) {
                    .step-line {
                        width: 30px;
                    }
                    .step-dot {
                        width: 28px;
                        height: 28px;
                        font-size: 0.9rem;
                    }
                }
            `}</style>
        </div>
    );
};

export default StepIndicator;
