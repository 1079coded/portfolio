// Portfolio JavaScript

// Clock & timer
function updateClock() {
    const now = new Date();
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const day = days[now.getDay()];
    const date = now.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit' });
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const clockElement = document.getElementById("clock");
    if (clockElement) {
        clockElement.textContent = `${day} ${date} ${time}`;
    }
}

// Initialize clock when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    updateClock(); // initial call
    setInterval(updateClock, 1000); // update every second

    // Ensure video background attempts to play (fixes autoplay issues on some browsers)
    const bgVideo = document.getElementById('bg-video');
    if (bgVideo && typeof bgVideo.play === 'function') {
        // Try to play immediately
        bgVideo.play().catch(() => {});
        // Also try again on first user interaction (for stricter browsers)
        const playOnInteract = () => {
            bgVideo.play().catch(() => {});
            window.removeEventListener('click', playOnInteract);
            window.removeEventListener('keydown', playOnInteract);
        };
        window.addEventListener('click', playOnInteract);
        window.addEventListener('keydown', playOnInteract);
    }
    
    // Demo of scramble effect on the header name
    const headerName = document.querySelector('.header-left');
    if (headerName && typeof useProgressiveScramble === 'function') {
        const scrambler = useProgressiveScramble(headerName, 'DANIEL ALFONZO THOMAS');
        
        // Example: scramble to different text on click
        headerName.addEventListener('click', function() {
            const currentText = scrambler.getText();
            if (currentText === 'DANIEL ALFONZO THOMAS') {
                scrambler.scrambleTo('The Creative', true, 0.003); // 1.2 seconds total
            } else {
                scrambler.scrambleTo('DANIEL ALFONZO THOMAS', true, 0.003); // 1.2 seconds total
            }
        });
        
        // Optional: Add hover effect
        headerName.style.cursor = 'pointer';
        headerName.title = 'Click to see scramble effect';
    }
    
    // Social scramble effect for footer-left
    const socialLink = document.getElementById('social-link');
    if (socialLink && typeof useProgressiveScramble === 'function') {
        // Initialize with "S"
        const socialScrambler = useProgressiveScramble(socialLink, 'S');
        
        // Mouse enter event - scramble from "S" to "SOCIAL"
        socialLink.addEventListener('mouseenter', function() {
            socialScrambler.scrambleTo("SOCIAL", true);
        });
        
        // Mouse leave event - scramble back from "SOCIAL" to "S"
        socialLink.addEventListener('mouseleave', function() {
            socialScrambler.scrambleTo("S", false);
        });
        
        // Click event to open Instagram
        socialLink.addEventListener('click', function(e) {
            e.preventDefault();
            window.open('https://www.instagram.com/danielalfonzothomas/', '_blank');
        });
        
        // Add cursor pointer and styling
        socialLink.style.cursor = 'pointer';
        socialLink.title = 'Visit Instagram Profile';
    }
    
    // About scramble effect for footer-right
    const aboutLink = document.getElementById('about-link');
    if (aboutLink && typeof useProgressiveScramble === 'function') {
        // Initialize with "A"
        const aboutScrambler = useProgressiveScramble(aboutLink, 'A');
        
        // Mouse enter event - scramble from "A" to "ABOUT"
        aboutLink.addEventListener('mouseenter', function() {
            aboutScrambler.scrambleTo("ABOUT", true);
        });
        
        // Mouse leave event - scramble back from "ABOUT" to "A"
        aboutLink.addEventListener('mouseleave', function() {
            aboutScrambler.scrambleTo("A", false);
        });
        
        // Add cursor pointer and styling
        aboutLink.style.cursor = 'pointer';
        aboutLink.title = 'About';
    }

    // Cover Image Scroll Animations
    // Register ScrollTrigger plugin
    if (typeof gsap !== 'undefined' && gsap.registerPlugin) {
        gsap.registerPlugin(ScrollTrigger);

        const covers = gsap.utils.toArray(".cover_image");

        covers.forEach((cover, i) => {
            const img = cover.querySelector("img");
            if (!img) return;

            // Scale up as it enters the viewport
            gsap.fromTo(
                img,
                { scale: 1 },
                {
                    scale: 1.2,
                    ease: "none",
                    scrollTrigger: {
                        trigger: cover,
                        start: "top 100%",     // Start scaling when cover is near bottom of viewport
                        end: "top 40%",      // Finish scaling when cover is well into viewport
                        scrub: 1,            // Reduced lag for smoother response
                    },
                }
            );

            // Scale down only when the NEXT cover starts to overlap
            const next = covers[i + 1];
            if (next) {
                gsap.fromTo(
                    img,
                    { scale: 1.2 },
                    {
                        scale: 0.5,
                        ease: "none",
                        scrollTrigger: {
                            trigger: next,
                            start: "top 90%",   // Start scaling down when next cover approaches
                            end: "top 40%",    // Finish when next cover is in sticky position
                            scrub: 1,          // Reduced lag for smoother response
                        },
                    }
                );
            }
        });
    }

    // Scroll Indicator Animation
    if (typeof gsap !== 'undefined' && gsap.registerPlugin) {
        gsap.registerPlugin(ScrollTrigger);

        const scrollScrubber = document.querySelector('.scroll-scrubber');
        const scrollIndicator = document.querySelector('.scroll-indicator');
        
        if (scrollScrubber && scrollIndicator) {
            // Calculate the available travel distance for the scrubber
            const indicatorHeight = scrollIndicator.offsetHeight;
            const scrubberHeight = scrollScrubber.offsetHeight;
            const maxTravelDistance = indicatorHeight - scrubberHeight;

            // Animate the scrubber position based on scroll progress
            gsap.to(scrollScrubber, {
                y: maxTravelDistance,
                ease: "none",
                scrollTrigger: {
                    trigger: "body",
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 0.5, // Smooth scrubbing with slight lag
                }
            });
        }
    }

    // Album Title Header Hover Effect
    const navLinks = document.getElementById('nav-links');
    if (navLinks && typeof useProgressiveScramble === 'function') {
        const defaultTitle = navLinks.textContent.trim(); // Get current page title
        let navScrambler = useProgressiveScramble(navLinks, defaultTitle);
        let currentTitle = defaultTitle;
        
        // Get all cover images with album titles
        const coverImages = document.querySelectorAll('.cover_image[data-album-title]');
        
        coverImages.forEach(function(coverImage) {
            const albumTitle = coverImage.getAttribute('data-album-title');
            
            // Mouse enter event - scramble to album title (faster)
            coverImage.addEventListener('mouseenter', function() {
                if (currentTitle !== albumTitle) {
                    currentTitle = albumTitle;
                    navScrambler.scrambleTo(albumTitle, true, 0.015); // Slower scramble speed
                }
            });
            
            // Mouse leave event - scramble back to page title (faster)
            coverImage.addEventListener('mouseleave', function() {
                if (currentTitle !== defaultTitle) {
                    currentTitle = defaultTitle;
                    navScrambler.scrambleTo(defaultTitle, false, 0.015); // Slower scramble speed
                }
            });
        });
    }
    
    // Global Page Transition Effect (works on all pages)
    function playPageTransition(callback) {
        // Create transition element if it doesn't exist
        let transitionEl = document.querySelector('.page-transition');
        if (!transitionEl) {
            transitionEl = document.createElement('div');
            transitionEl.className = 'page-transition';
            transitionEl.style.cssText = `
                position: fixed;
                left: 0;
                bottom: 0;
                width: 100vw;
                height: 0;
                background: blue;
                z-index: 99999;
                pointer-events: none;
                transition: none;
            `;
            document.body.appendChild(transitionEl);
        }
        
        // Fill from bottom to top
        if (typeof gsap !== 'undefined') {
            gsap.to(transitionEl, {
                height: '100vh',
                duration: 0.8,
                ease: 'power2.in',
                onComplete: () => {
                    // Empty from top to bottom
                    gsap.to(transitionEl, {
                        top: 0,
                        bottom: 'auto',
                        height: 0,
                        duration: 0.8,
                        ease: 'power2.out',
                        onComplete: () => {
                            // Reset for next use
                            transitionEl.style.top = '';
                            transitionEl.style.bottom = '0';
                            if (typeof callback === 'function') callback();
                        }
                    });
                }
            });
        } else {
            // Fallback if GSAP not available
            if (typeof callback === 'function') callback();
        }
    }

    // Handle about button navigation globally
    const aboutLinkGlobal = document.getElementById('about-link');
    if (aboutLinkGlobal) {
        aboutLinkGlobal.addEventListener('click', function(e) {
            // Ignore modifier keys
            if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
            e.preventDefault();
            e.stopPropagation();
            playPageTransition(function() {
                window.location.href = '/about';
            });
        });
    }

    // Handle header home link navigation with transition
    const headerHomeLink = document.querySelector('.header-home-link');
    if (headerHomeLink) {
        headerHomeLink.addEventListener('click', function(e) {
            // Ignore modifier keys
            if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
            e.preventDefault();
            e.stopPropagation();
            playPageTransition(function() {
                window.location.href = '/';
            });
        });
    }
});
