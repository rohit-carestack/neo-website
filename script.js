// Prevent browser from restoring scroll position
if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
}

// Immediately force to top
window.scrollTo(0, 0);

// Platform type toggle functionality
let platformType = 'growth'; // 'growth' or 'communication'
const platformTexts = {
    growth: 'Phone System & Practice Growth Platform',
    communication: 'Phone System & Communication Platform'
};

// Toggle platform type when logo is clicked
document.addEventListener('DOMContentLoaded', function() {
    const logoToggle = document.getElementById('logo-toggle');
    const platformTitle = document.getElementById('platform-title');
    
    if (logoToggle && platformTitle) {
        logoToggle.addEventListener('click', function() {
            // Toggle the platform type
            platformType = platformType === 'growth' ? 'communication' : 'growth';
            
            // Update the text with a smooth transition
            platformTitle.style.opacity = '0';
            
            setTimeout(() => {
                platformTitle.textContent = platformTexts[platformType];
                platformTitle.style.opacity = '1';
            }, 200);
            
            // Add a visual feedback to the logo
            logoToggle.style.transform = 'scale(0.95)';
            setTimeout(() => {
                logoToggle.style.transform = 'scale(1)';
            }, 150);
        });
    }

// Fade animation for hero subtitle text
    // Force to top on DOM ready
    window.scrollTo(0, 0);
    
    const fadeTexts = document.querySelectorAll('.fade-text');
    let currentIndex = 0;
    
    function fadeToNext() {
        fadeTexts[currentIndex].classList.remove('active');
        currentIndex = (currentIndex + 1) % fadeTexts.length;
        fadeTexts[currentIndex].classList.add('active');
    }
    
    setInterval(fadeToNext, 1800);

    // Rotation animation for hero therapy types
    const therapyTypes = document.querySelectorAll('.therapy-type');
    let currentTherapyIndex = 0;
    
    function rotateTherapyType() {
        therapyTypes[currentTherapyIndex].classList.remove('active');
        currentTherapyIndex = (currentTherapyIndex + 1) % therapyTypes.length;
        therapyTypes[currentTherapyIndex].classList.add('active');
    }
    
    setInterval(rotateTherapyType, 2000);

    // Rotation animation for specialty options
    const specialtyOptions = document.querySelectorAll('.specialty-option');
    let currentSpecialtyIndex = 0;
    
    function rotateSpecialty() {
        specialtyOptions[currentSpecialtyIndex].classList.remove('active');
        currentSpecialtyIndex = (currentSpecialtyIndex + 1) % specialtyOptions.length;
        specialtyOptions[currentSpecialtyIndex].classList.add('active');
    }
    
    setInterval(rotateSpecialty, 1000);

    // Pill tabs and card stacking functionality
    const pillTabs = document.querySelectorAll('.pill-tab');
    const contentPanels = document.querySelectorAll('.content-panel');
    const featuresSection = document.querySelector('.features-section');
    const pillTabsContainer = document.querySelector('.pill-tabs-container');
    
    if (!contentPanels.length || !featuresSection || !pillTabsContainer) return;

    let lastActivePanelIndex = 0;
    let isScrollingProgrammatically = false;
    let scrollTimeout = null;
    let lastCardLocked = false;
    let lastCardScrollThreshold = 0;
    
    // Track which panels have been focused for the first time
    const panelFirstFocus = new Set();
    
    // Animate panel content on first focus
    function animateFirstTimeFocus(panel, index) {
        if (panelFirstFocus.has(index)) {
            return; // Already animated
        }
        
        panelFirstFocus.add(index);
        panel.classList.add('first-time-focus');
        
        const featureItems = panel.querySelectorAll('.feature-item');
        
        // Animate heading first, then bullet points one by one
        featureItems.forEach((item, itemIndex) => {
            const delay = 500 + (itemIndex * 200); // 500ms for heading, then 200ms between bullets
            setTimeout(() => {
                item.classList.add('animate-in');
            }, delay);
        });
        
        // Remove the class after all animations complete
        const totalDuration = 500 + (featureItems.length * 200) + 500;
        setTimeout(() => {
            panel.classList.remove('first-time-focus');
            featureItems.forEach(item => {
                item.classList.remove('animate-in');
                item.style.opacity = '1'; // Ensure they stay visible
            });
        }, totalDuration);
    }

    // Update which panel is active and apply stacking effects
    function updateStackingEffect() {
        if (isScrollingProgrammatically) return;

        const scrollTop = window.scrollY;
        const pillTabsTop = pillTabsContainer.offsetTop;
        const pillTabsFixed = scrollTop >= pillTabsTop;

        // Don't apply stacking until pill tabs are fixed
        if (!pillTabsFixed) {
            contentPanels.forEach((panel, index) => {
                panel.style.transform = 'scale(1) translateY(0)';
                panel.style.opacity = '1';
                panel.style.visibility = 'visible';
                panel.style.zIndex = String(contentPanels.length - index);
                panel.style.pointerEvents = 'auto';
            });
            
            // Update active pill to first one
            if (lastActivePanelIndex !== 0) {
                pillTabs.forEach((tab, index) => {
                    tab.classList.toggle('active', index === 0);
                });
                lastActivePanelIndex = 0;
            }
            return;
        }

        // Calculate which panel should be active based on their actual positions
        const stickyPoint = scrollTop + 140; // The point where panels stick (140px from top)
        let currentPanelIndex = 0;
        
        // Find which panel should be active
        // We need to scroll significantly past a panel's top before switching to it
        for (let i = 0; i < contentPanels.length; i++) {
            const panel = contentPanels[i];
            const panelTop = panel.offsetTop;
            
            // For the last panel, use a special threshold so it activates when we're close to its top
            if (i === contentPanels.length - 1) {
                // Activate the last panel when sticky point is past its top position
                if (stickyPoint >= panelTop) {
                    currentPanelIndex = i;
                }
            } else {
                const nextPanelTop = contentPanels[i + 1].offsetTop;
                // Switch to this panel only when we're past its midpoint to the next panel
                const switchThreshold = panelTop + ((nextPanelTop - panelTop) * 0.3);
                
                if (stickyPoint >= switchThreshold) {
                    currentPanelIndex = i;
                }
            }
        }

        // Update active pill
        if (currentPanelIndex !== lastActivePanelIndex) {
            pillTabs.forEach((tab, index) => {
                tab.classList.toggle('active', index === currentPanelIndex);
            });
            
            // Stop cycling on previous panel
            if (contentPanels[lastActivePanelIndex]._stopCycling) {
                contentPanels[lastActivePanelIndex]._stopCycling();
            }
            
            // Trigger first-time animation for the new active panel
            animateFirstTimeFocus(contentPanels[currentPanelIndex], currentPanelIndex);
            
            // Start feature cycling for new active panel (always from first bullet)
            if (contentPanels[currentPanelIndex]._startCycling) {
                contentPanels[currentPanelIndex]._startCycling();
            }
            
            // When reaching the last card, set up the scroll lock threshold
            if (currentPanelIndex === contentPanels.length - 1 && !lastCardLocked) {
                lastCardLocked = true;
                const lastPanel = contentPanels[contentPanels.length - 1];
                lastCardScrollThreshold = lastPanel.offsetTop - 140 + (window.innerHeight * 0.8);
            }
            
            // Reset lock when scrolling back up from last card
            if (currentPanelIndex < contentPanels.length - 1 && lastCardLocked) {
                lastCardLocked = false;
            }
            
            lastActivePanelIndex = currentPanelIndex;
        }

        // Apply stacking effect to all panels
        contentPanels.forEach((panel, index) => {
            if (index < currentPanelIndex) {
                // Cards that have been scrolled past - stack them at the top
                const depth = currentPanelIndex - index;
                const scale = Math.max(0.95, 1 - (depth * 0.015));
                const translateY = -(depth * 15);
                
                panel.style.transform = `scale(${scale}) translateY(${translateY}px)`;
                panel.style.opacity = '1';
                panel.style.visibility = 'visible';
                panel.style.pointerEvents = 'auto';
                // Past cards: higher z-index for more recently viewed cards (but below pills)
                panel.style.zIndex = String(50 + index);
            } else if (index === currentPanelIndex) {
                // Current active card - high z-index but below pill tabs (1000)
                panel.style.transform = 'scale(1) translateY(0)';
                panel.style.opacity = '1';
                panel.style.visibility = 'visible';
                panel.style.pointerEvents = 'auto';
                panel.style.zIndex = String(100);
            } else {
                // Future cards - completely hidden with lowest z-index
                panel.style.transform = 'scale(1) translateY(0)';
                panel.style.opacity = '0';
                panel.style.visibility = 'hidden';
                panel.style.zIndex = String(1);
                // Make them not clickable when hidden
                panel.style.pointerEvents = 'none';
            }
        });
    }

    // Scroll to a specific panel
    function scrollToPanel(index) {
        isScrollingProgrammatically = true;
        
        const targetPanel = contentPanels[index];
        const panelTop = targetPanel.offsetTop;
        
        // Scroll so the panel reaches the sticky point (140px from top)
        const targetScroll = panelTop - 140;
        
        window.scrollTo({
            top: targetScroll,
            behavior: 'smooth'
        });

        // Reset the flag after scrolling completes
        if (scrollTimeout) clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            isScrollingProgrammatically = false;
            updateStackingEffect();
        }, 1000);
    }

    // Click navigation for pill tabs
    pillTabs.forEach((tab, index) => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            scrollToPanel(index);
        });
    });

    // Main scroll listener
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                updateStackingEffect();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    // Handle window resize
    let resizeTimeout = null;
    window.addEventListener('resize', function() {
        if (resizeTimeout) clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            updateStackingEffect();
        }, 100);
    }, { passive: true });

    // Feature items interaction with auto-cycling for each panel
    contentPanels.forEach(panel => {
        const featureItems = panel.querySelectorAll('.feature-item');
        if (featureItems.length === 0) return;

        let currentFeatureIndex = 0;
        let featureInterval = null;

        function activateFeature(index) {
            featureItems.forEach((item, i) => {
                if (i === index) {
                    item.classList.add('active');
                    const progressBar = item.querySelector('.feature-progress-bar');
                    if (progressBar) {
                        progressBar.style.animation = 'none';
                        setTimeout(() => {
                            progressBar.style.animation = 'progressAnimation 5s linear forwards';
                        }, 10);
                    }
                } else {
                    item.classList.remove('active');
                    const progressBar = item.querySelector('.feature-progress-bar');
                    if (progressBar) {
                        progressBar.style.animation = 'none';
                    }
                }
            });
            currentFeatureIndex = index;
        }

        function cycleFeatures() {
            const nextIndex = (currentFeatureIndex + 1) % featureItems.length;
            activateFeature(nextIndex);
        }

        function startCycling() {
            if (featureInterval) {
                clearInterval(featureInterval);
            }
            currentFeatureIndex = 0;
            activateFeature(0);
            featureInterval = setInterval(cycleFeatures, 5000);
        }

        function stopCycling() {
            if (featureInterval) {
                clearInterval(featureInterval);
                featureInterval = null;
            }
        }

        panel._startCycling = startCycling;
        panel._stopCycling = stopCycling;

        featureItems.forEach((item, index) => {
            item.addEventListener('click', function() {
                if (featureInterval) {
                    clearInterval(featureInterval);
                }
                activateFeature(index);
                featureInterval = setInterval(cycleFeatures, 5000);
            });
        });
    });

    // Initialize - activate first pill and start first panel
    pillTabs[0].classList.add('active');
    
    // Trigger first-time animation for the first panel
    animateFirstTimeFocus(contentPanels[0], 0);
    
    if (contentPanels[0]._startCycling) {
        contentPanels[0]._startCycling();
    }
    
    // Initial update
    updateStackingEffect();
});

// Force to top after everything loads
window.addEventListener('load', function() {
    window.scrollTo(0, 0);
});

// FAQ Accordion
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
});
