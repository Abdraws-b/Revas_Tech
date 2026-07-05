 // script for subsection for the hero section
        // Intersection Observer for Slide-in Animation
        const revasRows = document.querySelectorAll('.revas-reveal-right');

        const revasObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    // We keep observing if you want it to re-animate, 
                    // or use observer.unobserve(entry.target) for one-time.
                }
            });
        }, { threshold: 0.1 });

        revasRows.forEach(row => revasObserver.observe(row));

        // Roadmap Modal Controls
        const modal = document.getElementById('roadmapModal');
        const openBtn = document.getElementById('openRoadmap');
        const closeBtn = document.getElementById('closeRoadmap');

        openBtn.addEventListener('click', () => {
            modal.classList.add('open');
            document.body.style.overflow = 'hidden'; // Lock background scroll
        });

        closeBtn.addEventListener('click', () => {
            modal.classList.remove('open');
            document.body.style.overflow = 'auto'; // Restore scroll
        });

        // Close modal if user clicks the dark overlay
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('open');
                document.body.style.overflow = 'auto';
            }
        });


        //   script for about page
        const aboutSection = document.querySelector('.revas-about-fade-trigger');

        const aboutObserverOptions = {
            threshold: 0.2
        };

        const aboutObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                    // Stop observing once fade-in is complete
                    aboutObserver.unobserve(entry.target);
                }
            });
        }, aboutObserverOptions);

        if (aboutSection) {
            aboutObserver.observe(aboutSection);
        }






        // script for services

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        // Start watching the cards
        const profileCard = document.querySelectorAll('.profile');
        profileCard.forEach((card) => {
            observer.observe(card);
        });


        const seer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });


        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach((card) => {
            observer.observe(card);
        });


        // script for sub  services section

        const serviceData = {
            uiux: {
                title: "Cloud-Enhanced UI/UX Design",
                content: `<h3>How Cloud Improves It:</h3><p>Using cloud-based collaborative design tools allows designers to host "Live Prototypes" in the cloud. Instead of sending static files, Revas Tech provides a URL where clients see changes in real-time.</p><h3>Faster Solutions:</h3><p>Feedback loops are shortened from days to minutes. Developers can inspect CSS and assets instantly via the cloud link, removing manual hand-offs.</p>`
            },
            web: {
                title: "Cloud-Powered Web Development",
                content: `<h3>How Cloud Improves It:</h3><p>Cloud platforms provide Serverless Architecture and CDNs. Instead of manual configurations, we use "Infrastructure as Code" (IaC) to spin up environments instantly.</p><h3>Faster Solutions:</h3><p>Through CI/CD pipelines, every save is auto-tested and deployed. This allows for daily updates and getting products to market faster.</p>`
            },
            mobile: {
                title: "Mobile App Cloud Integration",
                content: `<h3>How Cloud Improves It:</h3><p>Mobile apps require backends. Cloud services offer Backend-as-a-Service (BaaS) for authentication, push notifications, and databases.</p><h3>Faster Solutions:</h3><p>We plug in cloud-native modules instead of building from scratch, shaving weeks off the timeline to focus on unique business growth features.</p>`
            },
            cloud: {
                title: "Core Cloud & Migration Services",
                content: `<h3>How Cloud Improves It:</h3><p>We remove the "hardware ceiling." Cloud infrastructure Auto-Scales, growing automatically as your traffic increases.</p><h3>Faster Solutions:</h3><p>Disaster recovery and backups are automated. We can roll back to snapshots in seconds, ensuring near-zero downtime and a business that is always "on."</p>`
            }
        };

        function openServModal(type) {
            const modal = document.getElementById('servModal');
            const body = document.getElementById('servModalBody');
            const data = serviceData[type];

            body.innerHTML = `<h2 style="color:#38ef7d; margin-bottom:20px;">${data.title}</h2>${data.content}`;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeServModal() {
            const modal = document.getElementById('servModal');
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }



        // Gallery script 

        const galleryItems = document.querySelectorAll('.revas-gal-fade-in');

        const galleryOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };

        const galleryObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Adding a small delay based on index for a staggered look
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, index % 5 * 100);
                    galleryObserver.unobserve(entry.target);
                }
            });
        }, galleryOptions);

        galleryItems.forEach(item => {
            galleryObserver.observe(item);
        });
  

        // script for testimony

        const testObserverOptions = {
    threshold: 0.15
};

const testimonialObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Staggered effect for cards
            setTimeout(() => {
                entry.target.classList.add('active');
            }, index % 3 * 150); 
            testimonialObserver.unobserve(entry.target);
        }
    });
}, testObserverOptions);

document.querySelectorAll('.revas-test-reveal').forEach(el => {
    testimonialObserver.observe(el);
});




//ADOPTING TO CLOUD SERVICES SECTION 

const cloudContent = {
    iaas: {
        title: "Infrastructure as a Service (IaaS)",
        desc: "IaaS provides on-demand access to fundamental computing resources like servers, storage, and networking. For a brand, this means you no longer buy physical hardware. You scale your infrastructure instantly as your user base grows. <strong>Relevance:</strong> Maximum flexibility and cost-efficiency by paying only for what you use."
    },
    paas: {
        title: "Platform as a Service (PaaS)",
        desc: "PaaS offers a cloud environment where developers can build, manage, and deliver applications without worrying about underlying infrastructure. <strong>Relevance:</strong> For your brand, this reduces 'Time-to-Market'. We can deploy new features for your clients faster because the cloud handles the complexity of the development environment."
    },
    saas: {
        title: "Software as a Service (SaaS)",
        desc: "SaaS delivers software applications over the internet, managed by the provider. Examples include your CRM, email, and collaboration tools. <strong>Relevance:</strong> SaaS ensures your team and your clients always have access to the latest version of your tools on any device, anywhere in the world, with zero installation overhead."
    }
};

function openCloudModal(type) {
    const data = cloudContent[type];
    const body = document.getElementById('cloudModalContent');
    body.innerHTML = `<h2 style="color:#38ef7d; margin-bottom:20px;">${data.title}</h2><p style="line-height:1.8; color:#ffff; font-size:1.1rem;">${data.desc}</p>`;
    document.getElementById('cloudModalOverlay').classList.add('active');
}

function closeCloudModal() {
    document.getElementById('cloudModalOverlay').classList.remove('active');
}

// Scroll Reveal Logic
const cloudRevealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.revas-cloud-reveal').forEach(el => cloudRevealObserver.observe(el));



//CONTACT SCRIPT

(function() {
    emailjs.init("HTvtgt67BqWXhu2X6"); 
})();

// Helper function to show modal
function showStatusModal(isSuccess, title, message) {
    const overlay = document.getElementById('revasStatusOverlay');
    const icon = document.getElementById('revasStatusIcon');
    const titleEl = document.getElementById('revasStatusTitle');
    const msgEl = document.getElementById('revasStatusMessage');

    titleEl.innerText = title;
    msgEl.innerText = message;

    if (isSuccess) {
        icon.innerHTML = '<i class="fas fa-check-circle"></i>';
        icon.style.color = "#38ef7d"; // Green
    } else {
        icon.innerHTML = '<i class="fas fa-exclamation-circle"></i>';
        icon.style.color = "#ff4d4d"; // Red
    }

    overlay.classList.add('active');
}

function closeStatusModal() {
    document.getElementById('revasStatusOverlay').classList.remove('active');
}

window.onload = function() {
    const contactForm = document.getElementById('revas-contact-form');
    const submitBtn = document.getElementById('revas-submit-btn');

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        submitBtn.innerHTML = "Sending...";
        submitBtn.style.opacity = "0.7";
        submitBtn.disabled = true;

        emailjs.sendForm('service_sjqs60j', 'template_dxq7q0r', this)
            .then(function() {
                showStatusModal(true, "Enquiry Sent!", "Thank you for reaching out. The Revas Tech team will contact you shortly.");
                submitBtn.innerHTML = "Submit";
                submitBtn.style.opacity = "1";
                submitBtn.disabled = false;
                contactForm.reset();
            }, function(error) {
                showStatusModal(false, "System Error", "We couldn't process your request right now. Please try again or email us directly.");
                console.log('FAILED...', error);
                submitBtn.innerHTML = "Submit";
                submitBtn.style.opacity = "1";
                submitBtn.disabled = false;
            });
    });
}


// FOOTER EMAIL SUBMMIT

document.getElementById('revas-news-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const newsBtn = document.getElementById('revas-news-btn');
    newsBtn.innerText = "...";
    newsBtn.disabled = true;

    // Parameters: "YOUR_SERVICE_ID", "NEWSLETTER_TEMPLATE_ID", "#FORM_ID"
    emailjs.sendForm('service_sjqs60j', 'template_axizguc', this)
        .then(function() {
            showStatusModal(true, "Subscription Active!", "Thank you for joining the Revas Tech inner circle.");
            newsBtn.innerText = "Submit";
            newsBtn.disabled = false;
            document.getElementById('revas-news-form').reset();
        }, function(error) {
            showStatusModal(false, "Try Again", "Newsletter subscription is currently unavailable.");
            newsBtn.innerText = "Submit";
            newsBtn.disabled = false;
        });
});