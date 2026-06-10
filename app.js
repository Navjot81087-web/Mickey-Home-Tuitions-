// app.js
// Firebase is removed! This app now uses the local MongoDB backend API.


// Dynamic View Components mapped to routes/IDs
const views = {
    'landing': document.getElementById('hero-section').outerHTML,
    'parent-search': `
        <div class="view-container" style="padding-top: 80px;">
            <div class="glass-card" style="padding: 40px;">
                <h2 style="font-size: 2rem; margin-bottom: 8px; text-align: center;">Request a <span class="highlight">Magical Tutor</span></h2>
                <p style="color: var(--text-muted); text-align: center; margin-bottom: 32px;">Fill out this request form and we will find the perfect tutor for your child.</p>
                
                <div style="display: flex; flex-direction: column; gap: 16px;">
                    <div>
                        <label style="display: block; font-size: 0.9rem; font-weight: 600; margin-bottom: 8px;">Parent's Name</label>
                        <input type="text" id="parentName" placeholder="e.g. John Doe" required style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--border-color); outline: none;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.9rem; font-weight: 600; margin-bottom: 8px;">Parent Email</label>
                        <input type="email" id="parentEmail" placeholder="e.g. john@example.com" required style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--border-color); outline: none;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.9rem; font-weight: 600; margin-bottom: 8px;">Child's Class / Grade</label>
                        <input type="text" id="childClass" placeholder="e.g. 5th Grade" required style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--border-color); outline: none;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.9rem; font-weight: 600; margin-bottom: 8px;">Subject(s) Needed</label>
                        <input type="text" id="reqSubjects" placeholder="e.g. Mathematics, Science" required style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--border-color); outline: none;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.9rem; font-weight: 600; margin-bottom: 8px;">Preferred Time</label>
                        <input type="text" id="preferredTime" placeholder="e.g. 4 PM - 6 PM (Weekdays)" required style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--border-color); outline: none;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.9rem; font-weight: 600; margin-bottom: 8px;">Budget Rate (₹ per hr)</label>
                        <input type="number" id="budget" placeholder="e.g. 500" required style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--border-color); outline: none;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.9rem; font-weight: 600; margin-bottom: 8px;">WhatsApp Number</label>
                        <input type="tel" id="reqWhatsapp" placeholder="Your WhatsApp Number" required style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--border-color); outline: none;">
                    </div>
                    <div style="margin-top: 16px;">
                        <button class="btn btn-primary btn-full btn-large" id="submitRequestBtn" onclick="submitParentRequest()">Submit Request</button>
                        <button class="btn btn-outline btn-full" style="margin-top: 12px;" onclick="navigateTo('landing')">Go Back</button>
                    </div>
                </div>
            </div>
        </div>
    `,
    'about-us': `
        <div class="view-container" style="padding-top: 80px;">
            <div class="glass-card" style="padding: 40px; text-align: center;">
                <i class="ri-star-smile-fill" style="font-size: 4rem; color: var(--secondary-color);"></i>
                <h2 style="font-size: 2.5rem; margin-bottom: 24px;">Why Choose <span class="highlight">Mickey Home Tuitions?</span></h2>
                
                <p style="font-size: 1.1rem; color: var(--text-muted); margin-bottom: 32px; line-height: 1.8;">
                    At Mickey Home Tuitions Clubhouse, we believe learning should be a magical experience! We are dedicated to connecting parents with passionate, verified, and fun educators. Our mission is to make tutoring enjoyable and effective, helping every child reach their full potential with a smile.
                </p>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 24px; text-align: left;">
                    <div style="padding: 24px; background: rgba(255,255,255,0.6); border-radius: var(--radius-lg);">
                        <i class="ri-shield-check-fill" style="font-size: 2rem; color: var(--primary-color);"></i>
                        <h4 style="font-size: 1.2rem; margin: 12px 0 8px;">100% Verified Tutors</h4>
                        <p style="font-size: 0.9rem; color: var(--text-muted);">Every tutor goes through a rigorous verification process to ensure absolute safety and quality.</p>
                    </div>
                    <div style="padding: 24px; background: rgba(255,255,255,0.6); border-radius: var(--radius-lg);">
                        <i class="ri-wallet-3-fill" style="font-size: 2rem; color: var(--primary-color);"></i>
                        <h4 style="font-size: 1.2rem; margin: 12px 0 8px;">You Set the Rate</h4>
                        <p style="font-size: 0.9rem; color: var(--text-muted);">Flexible budgeting means you can find the perfect educator at a price that works for your family.</p>
                    </div>
                    <div style="padding: 24px; background: rgba(255,255,255,0.6); border-radius: var(--radius-lg);">
                        <i class="ri-magic-fill" style="font-size: 2rem; color: var(--primary-color);"></i>
                        <h4 style="font-size: 1.2rem; margin: 12px 0 8px;">Joyful Learning</h4>
                        <p style="font-size: 0.9rem; color: var(--text-muted);">Our tutors bring enthusiasm and creativity to every session to keep kids engaged and happy!</p>
                    </div>
                    <div style="padding: 24px; background: rgba(255,255,255,0.6); border-radius: var(--radius-lg);">
                        <i class="ri-book-heart-fill" style="font-size: 2rem; color: var(--primary-color);"></i>
                        <h4 style="font-size: 1.2rem; margin: 12px 0 8px;">Free Trial Classes</h4>
                        <p style="font-size: 0.9rem; color: var(--text-muted);">Not sure? Book a 1-hour free magical demo class to find the perfect match risk-free.</p>
                    </div>
                </div>
                
                <button class="btn btn-primary btn-large" style="margin-top: 40px;" onclick="navigateTo('parent-search')">Submit a Request</button>
            </div>
        </div>
    `,
    'terms': `
        <div class="view-container" style="padding-top: 80px;">
            <div class="glass-card" style="padding: 40px; text-align: left;">
                <h2 style="font-size: 2.2rem; margin-bottom: 24px; text-align: center;">Terms of Service</h2>
                <p style="color: var(--text-muted); margin-bottom: 24px; line-height: 1.8;">
                    Welcome to Mickey Home Tuitions. By using our website and services, you agree to the terms below. These terms keep the tutor matching process safe, transparent, and reliable.
                </p>
                <h3 style="margin-bottom: 12px; color: var(--text-main);">General Terms</h3>
                <ul style="color: var(--text-muted); line-height: 1.8; margin-left: 20px;">
                    <li>Parents and tutors are responsible for confirming session details and payment arrangements directly.</li>
                    <li>Our platform helps connect families with tutors but does not act as a tutor employer or schooling institution.</li>
                    <li>Any training schedules, cancellations, or refunds should be communicated clearly between both parties.</li>
                </ul>
                <h3 style="margin-top: 24px; margin-bottom: 12px; color: var(--text-main);">User Responsibilities</h3>
                <ul style="color: var(--text-muted); line-height: 1.8; margin-left: 20px;">
                    <li>Use accurate information when submitting requests and tutor profiles.</li>
                    <li>Keep communication respectful and provide honest feedback.</li>
                    <li>Do not use the site for any unlawful or abusive activity.</li>
                </ul>
                <h3 style="margin-top: 24px; margin-bottom: 12px; color: var(--text-main);">Disclaimer</h3>
                <p style="color: var(--text-muted); line-height: 1.8; margin-left: 20px;">
                    Mickey Home Tuitions does not guarantee tutor results, exam scores, or specific learning outcomes. We act as a matchmaking service and do not directly provide teaching services.
                </p>
                <button class="btn btn-outline btn-large" style="margin-top: 32px;" onclick="navigateTo('landing')">Back to Home</button>
            </div>
        </div>
    `,
    'privacy': `
        <div class="view-container" style="padding-top: 80px;">
            <div class="glass-card" style="padding: 40px; text-align: left;">
                <h2 style="font-size: 2.2rem; margin-bottom: 24px; text-align: center;">Privacy Policy</h2>
                <p style="color: var(--text-muted); margin-bottom: 24px; line-height: 1.8;">
                    At Mickey Home Tuitions, we take your privacy seriously. We collect only the details needed to connect you with tutors and improve our tutoring service.
                </p>
                <h3 style="margin-bottom: 12px; color: var(--text-main);">Information We Collect</h3>
                <ul style="color: var(--text-muted); line-height: 1.8; margin-left: 20px;">
                    <li>Contact details such as email, phone number, and location.</li>
                    <li>Request information including grade level, subjects, and budget.</li>
                    <li>Optional tutor profile details for aspiring tutors.</li>
                </ul>
                <h3 style="margin-top: 24px; margin-bottom: 12px; color: var(--text-main);">How We Use It</h3>
                <ul style="color: var(--text-muted); line-height: 1.8; margin-left: 20px;">
                    <li>To match parents with suitable tutors and schedule sessions.</li>
                    <li>To send service updates and respond to inquiries.</li>
                    <li>To improve our platform and user experience.</li>
                </ul>
                <h3 style="margin-top: 24px; margin-bottom: 12px; color: var(--text-main);">Security</h3>
                <p style="color: var(--text-muted); line-height: 1.8; margin-left: 20px;">
                    We do not sell your personal data. Information is stored securely and shared only with trusted tutors on the platform when necessary.
                </p>
                <button class="btn btn-outline btn-large" style="margin-top: 32px;" onclick="navigateTo('landing')">Back to Home</button>
            </div>
        </div>
    `,
    'tutor-signup': `
        <div class="view-container" style="padding-top: 80px;">
            <div class="glass-card" style="padding: 40px;">
                <h2 style="font-size: 2rem; margin-bottom: 8px; text-align: center;">Join as a <span class="highlight">Tutor</span></h2>
                <p style="color: var(--text-muted); text-align: center; margin-bottom: 32px;">Create your profile, get verified, and showcase your student's success.</p>
                
                <div style="display: flex; flex-direction: column; gap: 16px;">
                    <div>
                        <label style="display: block; font-size: 0.9rem; font-weight: 600; margin-bottom: 8px;">Full Name</label>
                        <input type="text" id="tutorName" placeholder="John Doe" required style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--border-color); outline: none;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.9rem; font-weight: 600; margin-bottom: 8px;">Email</label>
                        <input type="email" id="tutorEmail" placeholder="e.g. tutor@example.com" required style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--border-color); outline: none;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.9rem; font-weight: 600; margin-bottom: 8px;">Subjects You Teach</label>
                        <input type="text" id="tutorSubjects" placeholder="e.g. 10th Math, 12th Physics" required style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--border-color); outline: none;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.9rem; font-weight: 600; margin-bottom: 8px;">Expected Hourly Rate</label>
                        <input type="number" id="expectedRate" placeholder="₹ per hour" required style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--border-color); outline: none;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.9rem; font-weight: 600; margin-bottom: 8px;">WhatsApp Number</label>
                        <input type="tel" id="tutorWhatsapp" placeholder="Your WhatsApp Number" required style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--border-color); outline: none;">
                    </div>
                    <div style="margin-top: 16px;">
                        <button class="btn btn-primary btn-full btn-large" id="submitTutorBtn" onclick="submitTutorSignup()">Submit & Request Verification</button>
                        <button class="btn btn-outline btn-full" style="margin-top: 12px;" onclick="navigateTo('landing')">Cancel</button>
                    </div>
                </div>
            </div>
        </div>
    `
};

const appContent = document.getElementById('app-content');

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 20) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Simple Router
window.navigateTo = function (viewId) {
    if (views[viewId]) {
        // Fade out
        appContent.style.opacity = '0';
        appContent.style.transform = 'translateY(10px)';
        appContent.style.transition = 'all 0.3s ease';

        setTimeout(() => {
            // Update Inner HTML
            appContent.innerHTML = views[viewId];
            window.scrollTo(0, 0);

            // Re-render original node if landing since it was an object reference originally, 
            // wait we saved it as outerHTML string, so it's fine.

            // Fade In
            appContent.style.opacity = '1';
            appContent.style.transform = 'translateY(0)';
        }, 300);
    }
}

// Modal functions
window.openAuthModal = function (type) {
    if (type === 'login') {
        alert("Login modal will pop up here.");
    } else {
        alert("Sign up modal will pop up here.");
    }
}

// Drawer functions
window.openDrawer = function () {
    document.getElementById('classes-drawer').classList.add('active');
    document.getElementById('drawer-overlay').classList.add('active');
};

window.closeDrawer = function () {
    document.getElementById('classes-drawer').classList.remove('active');
    document.getElementById('drawer-overlay').classList.remove('active');
};

window.toggleMobileNav = function () {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('mobile-open');
};

window.closeMobileNav = function () {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks.classList.contains('mobile-open')) {
        navLinks.classList.remove('mobile-open');
    }
};

window.scrollToFooter = function () {
    const footer = document.getElementById('site-footer');
    if (footer) {
        footer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
};

window.submitParentRequest = async function () {
    const parentName = document.getElementById('parentName').value;
    const childClass = document.getElementById('childClass').value;
    const subjects = document.getElementById('reqSubjects').value;
    const preferredTime = document.getElementById('preferredTime').value;
    const budget = document.getElementById('budget').value;
    const parentEmail = document.getElementById('parentEmail').value;
    const whatsappNumber = document.getElementById('reqWhatsapp').value;

    if (!parentName || !parentEmail || !childClass || !subjects || !preferredTime || !budget || !whatsappNumber) {
        alert("Please fill in all request fields before submitting.");
        return;
    }

    try {
        const response = await fetch('/api/requests', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ parentName, parentEmail, childClass, subjects, preferredTime, budget, whatsappNumber })
        });
        const result = await response.json();

        if (response.ok) {
            alert("Request Submitted! We will contact you soon.");
            navigateTo('landing');
        } else {
            alert("Error saving request: " + result.message);
        }
    } catch (e) {
        console.error("Error submitting request: ", e);
        alert("Error connecting to server. Please try again.");
    }
};

window.submitTutorSignup = async function () {
    const fullName = document.getElementById('tutorName').value;
    const tutorEmail = document.getElementById('tutorEmail').value;
    const subjects = document.getElementById('tutorSubjects').value;
    const expectedRate = document.getElementById('expectedRate').value;
    const whatsappNumber = document.getElementById('tutorWhatsapp').value;

    if (!fullName || !tutorEmail || !subjects || !expectedRate || !whatsappNumber) {
        alert("Please fill in all tutor signup fields before submitting.");
        return;
    }

    try {
        const response = await fetch('/api/tutors', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fullName, tutorEmail, subjects, expectedRate, whatsappNumber })
        });
        const result = await response.json();

        if (response.ok) {
            alert("Profile Created! Waiting for Admin Verification.");
            navigateTo('landing');
        } else {
            alert("Error saving signup: " + result.message);
        }
    } catch (e) {
        console.error("Error submitting signup: ", e);
        alert("Error connecting to server. Please try again.");
    }
};
