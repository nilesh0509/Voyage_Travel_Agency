// Modern Travel Agency Script - COMPLETE VERSION

// Global variables
let bookingHistory = [];
let isMobileMenuOpen = false;
let currentModal = null;

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    // Hide loader after 1 second
    setTimeout(() => {
        const loader = document.getElementById('loader');
        loader.classList.add('hidden');
        setTimeout(() => {
            loader.style.display = 'none';
        }, 300);
    }, 1000);
    
    // Initialize all components
    initMobileMenu();
    initSmoothScroll();
    initDestinationFilter();
    initStatsCounter();
    initPackageAnimations();
    initFloatingCards();
    loadBookingHistory();
    
    // Show home section by default
    showSection('home');
    
    // Close modals when clicking outside
    document.addEventListener('click', function(event) {
        if (currentModal && event.target.classList.contains('modal-overlay')) {
            closeModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && currentModal) {
            closeModal();
        }
    });
});

// Initialize Mobile Menu
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    
    if (!mobileMenuBtn || !mainNav) return;
    
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    
    // Close menu when clicking on links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (isMobileMenuOpen) {
                toggleMobileMenu();
            }
        });
    });
}

function toggleMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    
    isMobileMenuOpen = !isMobileMenuOpen;
    mainNav.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
    
    if (isMobileMenuOpen) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

// Smooth Scrolling
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });
}

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const headerHeight = document.querySelector('header').offsetHeight;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// Section Navigation
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.add('active');
        
        // Update URL hash without scrolling
        window.history.pushState(null, null, `#${sectionId}`);
        
        // Update active nav link
        document.querySelectorAll('nav a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('onclick')?.includes(sectionId)) {
                link.classList.add('active');
            }
        });
        
        // Scroll to top of page
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Close mobile menu if open
        if (isMobileMenuOpen) {
            toggleMobileMenu();
        }
    }
}

// Destination Filter
function initDestinationFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
        });
    });
}

function filterDestinations(category) {
    const destinations = document.querySelectorAll('.destination-card');
    
    destinations.forEach(destination => {
        if (category === 'all' || destination.dataset.category.includes(category)) {
            destination.style.display = 'block';
            setTimeout(() => {
                destination.style.opacity = '1';
                destination.style.transform = 'translateY(0)';
            }, 10);
        } else {
            destination.style.opacity = '0';
            destination.style.transform = 'translateY(20px)';
            setTimeout(() => {
                destination.style.display = 'none';
            }, 300);
        }
    });
}

function showAllDestinations() {
    showSection('destinations');
    filterDestinations('all');
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent === 'All') {
            btn.classList.add('active');
        }
    });
}

// Floating Cards Animation
function initFloatingCards() {
    const cards = document.querySelectorAll('.floating-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
    });
}

// Package Animations on Scroll
function initPackageAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.package-card, .destination-card').forEach(card => {
        observer.observe(card);
    });
}

// Stats Counter Animation
function initStatsCounter() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const statsSection = document.getElementById('stats');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

function animateStats() {
    const counters = document.querySelectorAll('[data-count]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const suffix = counter.textContent.includes('%') ? '%' : '';
        const duration = 2000;
        const step = target / (duration / 16);
        
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current) + suffix;
        }, 16);
    });
}

// Booking Functions
function bookNow() {
    showBookingModal('Plan Your Journey', 'Please fill in your details to book your dream vacation');
}

function bookPackage(packageName, price) {
    const modalHTML = `
        <div class="modal-overlay" id="bookingModal">
            <div class="modal">
                <div class="modal-header">
                    <h3>Booking Confirmation</h3>
                    <button class="close-modal" onclick="closeModal()">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="booking-success">
                        <div class="success-icon">
                            <i class="fas fa-check"></i>
                        </div>
                        <h4>${packageName} Package Booked!</h4>
                        <p>Price: ${price}</p>
                        <div class="booking-details">
                            <div class="detail-item">
                                <span>Package:</span>
                                <strong>${packageName}</strong>
                            </div>
                            <div class="detail-item">
                                <span>Price:</span>
                                <strong>${price}</strong>
                            </div>
                            <div class="detail-item">
                                <span>Status:</span>
                                <span style="color: var(--success); font-weight: 600;">Confirmed ✓</span>
                            </div>
                            <div class="detail-item">
                                <span>Booking ID:</span>
                                <code>VOY${Date.now().toString().slice(-8)}</code>
                            </div>
                        </div>
                        <p>Thank you for booking with us! We'll send the complete details to your email.</p>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="closeModal()">Close</button>
                    <button class="btn-primary" onclick="downloadInvoice()">
                        <i class="fas fa-download"></i> Download Invoice
                    </button>
                </div>
            </div>
        </div>
    `;
    
    showModal(modalHTML);
    
    // Add to booking history
    const booking = {
        id: Date.now(),
        package: packageName,
        price: price,
        date: new Date().toLocaleDateString()
    };
    bookingHistory.push(booking);
    saveBookingHistory();
    
    showToast('Booking confirmed successfully!', 'success');
}

function bookDestination(destinationName) {
    const modalHTML = `
        <div class="modal-overlay" id="destinationModal">
            <div class="modal">
                <div class="modal-header">
                    <h3>Explore ${destinationName}</h3>
                    <button class="close-modal" onclick="closeModal()">&times;</button>
                </div>
                <div class="modal-body">
                    <p>Tell us about your travel plans for ${destinationName}</p>
                    <div class="contact-form">
                        <div class="form-group">
                            <label for="destName">Full Name *</label>
                            <input type="text" id="destName" placeholder="Your Name" required>
                        </div>
                        <div class="form-group">
                            <label for="destEmail">Email *</label>
                            <input type="email" id="destEmail" placeholder="your.email@example.com" required>
                        </div>
                        <div class="form-group">
                            <label for="destDate">Travel Date *</label>
                            <input type="date" id="destDate" required min="${new Date().toISOString().split('T')[0]}">
                        </div>
                        <div class="form-group">
                            <label for="destDuration">Duration (Days) *</label>
                            <select id="destDuration" required>
                                <option value="3-5">3-5 Days</option>
                                <option value="5-7">5-7 Days</option>
                                <option value="7-10" selected>7-10 Days</option>
                                <option value="10+">10+ Days</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="destTravelers">Number of Travelers *</label>
                            <input type="number" id="destTravelers" min="1" max="20" value="2" required>
                        </div>
                        <div class="form-group">
                            <label for="destBudget">Budget Range *</label>
                            <select id="destBudget" required>
                                <option value="50000-100000">₹50,000 - ₹1,00,000</option>
                                <option value="100000-200000" selected>₹1,00,000 - ₹2,00,000</option>
                                <option value="200000-500000">₹2,00,000 - ₹5,00,000</option>
                                <option value="500000+">₹5,00,000+</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="closeModal()">Cancel</button>
                    <button class="btn-primary" onclick="submitDestinationRequest('${destinationName}')">
                        <i class="fas fa-paper-plane"></i> Send Inquiry
                    </button>
                </div>
            </div>
        </div>
    `;
    
    showModal(modalHTML);
}

function submitDestinationRequest(destinationName) {
    const name = document.getElementById('destName')?.value;
    const email = document.getElementById('destEmail')?.value;
    const date = document.getElementById('destDate')?.value;
    const duration = document.getElementById('destDuration')?.value;
    const travelers = document.getElementById('destTravelers')?.value;
    const budget = document.getElementById('destBudget')?.value;
    
    if (!name || !email || !date || !duration || !travelers || !budget) {
        showToast('Please fill in all required fields', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showToast('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate sending request
    showToast(`Your inquiry for ${destinationName} has been sent! We'll contact you within 24 hours.`, 'success');
    
    // Save inquiry
    const inquiry = {
        id: Date.now(),
        destination: destinationName,
        name: name,
        email: email,
        date: date,
        duration: duration,
        travelers: travelers,
        budget: budget,
        timestamp: new Date().toISOString()
    };
    
    saveInquiry(inquiry);
    closeModal();
}

function saveInquiry(inquiry) {
    let inquiries = JSON.parse(localStorage.getItem('travelInquiries') || '[]');
    inquiries.unshift(inquiry);
    localStorage.setItem('travelInquiries', JSON.stringify(inquiries.slice(0, 50)));
}

// Modal Functions
function showBookingModal(title, message) {
    const modalHTML = `
        <div class="modal-overlay" id="bookingModal">
            <div class="modal">
                <div class="modal-header">
                    <h3>${title}</h3>
                    <button class="close-modal" onclick="closeModal()">&times;</button>
                </div>
                <div class="modal-body">
                    <p>${message}</p>
                    <div class="contact-form">
                        <div class="form-group">
                            <label for="modalName">Full Name *</label>
                            <input type="text" id="modalName" placeholder="Your Name" required>
                        </div>
                        <div class="form-group">
                            <label for="modalEmail">Email *</label>
                            <input type="email" id="modalEmail" placeholder="your.email@example.com" required>
                        </div>
                        <div class="form-group">
                            <label for="modalDate">Travel Date *</label>
                            <input type="date" id="modalDate" required min="${new Date().toISOString().split('T')[0]}">
                        </div>
                        <div class="form-group">
                            <label for="modalTravelers">Number of Travelers *</label>
                            <input type="number" id="modalTravelers" min="1" max="10" value="1" required>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="closeModal()">Cancel</button>
                    <button class="btn-primary" onclick="submitBooking()">
                        <i class="fas fa-check"></i> Confirm Booking
                    </button>
                </div>
            </div>
        </div>
    `;
    
    showModal(modalHTML);
}

function showModal(modalHTML) {
    // Remove existing modal
    if (currentModal) {
        currentModal.remove();
    }
    
    // Create new modal
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    currentModal = document.querySelector('.modal-overlay');
    currentModal.style.display = 'flex';
    
    // Prevent body scrolling
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    if (currentModal) {
        currentModal.style.display = 'none';
        setTimeout(() => {
            currentModal.remove();
            currentModal = null;
        }, 300);
        
        // Restore body scrolling
        document.body.style.overflow = 'auto';
    }
}

function submitBooking() {
    const name = document.getElementById('modalName')?.value;
    const email = document.getElementById('modalEmail')?.value;
    const date = document.getElementById('modalDate')?.value;
    const travelers = document.getElementById('modalTravelers')?.value;
    
    if (!name || !email || !date || !travelers) {
        showToast('Please fill in all required fields', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showToast('Please enter a valid email address', 'error');
        return;
    }
    
    closeModal();
    showToast('Booking request submitted successfully! We will contact you shortly.', 'success');
}

// Contact Form Submission
function sendMsg() {
    const name = document.getElementById('contactName')?.value;
    const email = document.getElementById('contactEmail')?.value;
    const destination = document.getElementById('contactDestination')?.value;
    const message = document.getElementById('contactMessage')?.value;
    
    if (!name || !email || !message) {
        showToast('Please fill in all required fields', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showToast('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate sending message
    const submitBtn = document.querySelector('.submit-btn');
    const originalHTML = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        showToast('Message sent successfully! We will respond within 24 hours.', 'success');
        
        // Reset form
        document.getElementById('contactName').value = '';
        document.getElementById('contactEmail').value = '';
        document.getElementById('contactDestination').value = '';
        document.getElementById('contactMessage').value = '';
        
        // Reset button
        submitBtn.innerHTML = originalHTML;
        submitBtn.disabled = false;
    }, 1500);
}

// Newsletter Subscription
function subscribeNewsletter() {
    const emailInput = document.getElementById('newsletterEmail');
    const email = emailInput?.value;
    
    if (!email) {
        showToast('Please enter your email address', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showToast('Please enter a valid email address', 'error');
        return;
    }
    
    showToast('Thank you for subscribing to our newsletter!', 'success');
    emailInput.value = '';
}

// Toast Notification
function showToast(message, type = 'success') {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fas fa-${type === 'success' ? 'check' : 'exclamation'}"></i>
        </div>
        <div class="toast-content">
            <p>${message}</p>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Show toast
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    // Hide and remove toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Download Invoice (Simulated)
function downloadInvoice() {
    showToast('Preparing your invoice...', 'success');
    
    setTimeout(() => {
        showToast('Invoice downloaded successfully!', 'success');
        closeModal();
    }, 1500);
}

// Utility Functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Booking History Management
function saveBookingHistory() {
    localStorage.setItem('travelBookings', JSON.stringify(bookingHistory));
}

function loadBookingHistory() {
    const saved = localStorage.getItem('travelBookings');
    if (saved) {
        bookingHistory = JSON.parse(saved);
    }
}

// Make functions available globally
window.showSection = showSection;
window.bookNow = bookNow;
window.bookPackage = bookPackage;
window.bookDestination = bookDestination;
window.filterDestinations = filterDestinations;
window.showAllDestinations = showAllDestinations;
window.sendMsg = sendMsg;
window.closeModal = closeModal;
window.submitBooking = submitBooking;
window.submitDestinationRequest = submitDestinationRequest;
window.downloadInvoice = downloadInvoice;
window.scrollToSection = scrollToSection;
window.subscribeNewsletter = subscribeNewsletter;