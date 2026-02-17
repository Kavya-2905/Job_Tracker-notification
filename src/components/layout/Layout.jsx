
import React from 'react';

const Layout = ({
    currentStep = 1,
    totalSteps = 5,
    status = 'In Progress',
    title = 'Page Title',
    subtitle = 'Page subtitle explaining the context.',
    children,
    sidePanelContent,
    proofStatus = {
        uiBuilt: false,
        logicWorking: false,
        testPassed: false,
        deployed: false
    }
}) => {
    return (
        <div className="kn-app">
            {/* 1. Top Bar */}
            <header className="kn-topbar">
                <div className="kn-logo">KodNest Premium Build</div>
                <div className="kn-progress">Step {currentStep} / {totalSteps}</div>
                <div className="kn-status-badge">{status}</div>
            </header>

            {/* 2. Context Header */}
            <div className="kn-context-header">
                <div className="kn-container">
                    <h1 className="kn-context-title">{title}</h1>
                    <div className="kn-context-subtitle">{subtitle}</div>
                </div>
            </div>

            {/* Main Area: 3. Workspace + 4. Panel */}
            <main className="kn-main">
                <section className="kn-workspace">
                    <div className="kn-container">
                        {children}
                    </div>
                </section>

                <aside className="kn-panel">
                    {sidePanelContent}
                </aside>
            </main>

            {/* 5. Proof Footer */}
            <footer className="kn-proof-footer">
                <div className="kn-checklist">
                    <div className="kn-check-item">
                        <input type="checkbox" checked={proofStatus.uiBuilt} readOnly /> UI Built
                    </div>
                    <div className="kn-check-item">
                        <input type="checkbox" checked={proofStatus.logicWorking} readOnly /> Logic Working
                    </div>
                    <div className="kn-check-item">
                        <input type="checkbox" checked={proofStatus.testPassed} readOnly /> Test Passed
                    </div>
                    <div className="kn-check-item">
                        <input type="checkbox" checked={proofStatus.deployed} readOnly /> Deployed
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
