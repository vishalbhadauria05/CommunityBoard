// Navigation functionality
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Update navigation
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => link.classList.remove('active'));
    event.target.classList.add('active');
}

// Modal functionality
function showAdminModal() {
    document.getElementById('adminModal').style.display = 'block';
}

function showPostAdModal() {
    document.getElementById('postAdModal').style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    if (modalId === 'adminDashboard') {
        document.getElementById('postNoticeForm').style.display = 'none';
        document.getElementById('postEventForm').style.display = 'none';
    }
}

// Admin functionality
function adminLogin(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Simple authentication (in real application, this would be server-side)
    if (username === 'admin' && password === 'admin123') {
        closeModal('adminModal');
        document.getElementById('adminDashboard').style.display = 'block';
        document.getElementById('username').value = '';
        document.getElementById('password').value = '';
    } else {
        alert('Invalid credentials! Use username: admin, password: admin123');
    }
}

function showPostNoticeForm() {
    document.getElementById('postNoticeForm').style.display = 'block';
    document.getElementById('postEventForm').style.display = 'none';
}

function showPostEventForm() {
    document.getElementById('postEventForm').style.display = 'block';
    document.getElementById('postNoticeForm').style.display = 'none';
}

function logout() {
    closeModal('adminDashboard');
}

// Post notice functionality
function postNotice(event) {
    event.preventDefault();
    
    const title = document.getElementById('noticeTitle').value;
    const type = document.getElementById('noticeType').value;
    const content = document.getElementById('noticeContent').value;
    const postedBy = document.getElementById('postedBy').value;
    
    const currentDate = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
    
    const noticeHTML = `
        <div class="notice-card ${type === 'urgent' ? 'urgent' : type === 'event' ? 'event' : ''}">
            <div class="notice-header">
                <span class="notice-type ${type}">${type.charAt(0).toUpperCase() + type.slice(1)}</span>
                <span class="notice-date">${currentDate}</span>
            </div>
            <h4>${title}</h4>
            <p>${content}</p>
            <p><strong>Posted by:</strong> ${postedBy}</p>
        </div>
    `;
    
    const noticesContainer = document.getElementById('noticesContainer');
    noticesContainer.insertAdjacentHTML('afterbegin', noticeHTML);
    
    // Show success message
    const successMsg = document.getElementById('noticeSuccess');
    successMsg.textContent = 'Notice posted successfully!';
    successMsg.style.display = 'block';
    
    // Reset form
    event.target.reset();
    
    // Hide success message after 3 seconds
    setTimeout(() => {
        successMsg.style.display = 'none';
    }, 3000);
}

// Post event functionality
function postEvent(event) {
    event.preventDefault();
    
    const title = document.getElementById('eventTitle').value;
    const date = new Date(document.getElementById('eventDate').value);
    const time = document.getElementById('eventTime').value;
    const venue = document.getElementById('eventVenue').value;
    const description = document.getElementById('eventDescription').value;
    
    const day = date.getDate();
    const month = date.toLocaleDateString('en-US', { month: 'long' });
    
    const eventHTML = `
        <div class="event-card">
            <div class="event-date">
                <div class="event-day">${day}</div>
                <div class="event-month">${month}</div>
            </div>
            <div class="event-content">
                <h4>${title}</h4>
                <p><strong>Time:</strong> ${time}</p>
                <p><strong>Venue:</strong> ${venue}</p>
                <p>${description}</p>
            </div>
        </div>
    `;
    
    const eventsContainer = document.querySelector('.events-grid');
    eventsContainer.insertAdjacentHTML('afterbegin', eventHTML);
    
    // Show success message
    const successMsg = document.getElementById('eventSuccess');
    successMsg.textContent = 'Event added successfully!';
    successMsg.style.display = 'block';
    
    // Reset form
    event.target.reset();
    
    // Hide success message after 3 seconds
    setTimeout(() => {
        successMsg.style.display = 'none';
    }, 3000);
}

// Post advertisement functionality
function postAd(event) {
    event.preventDefault();
    
    const type = document.getElementById('adType').value;
    const title = document.getElementById('adTitle').value;
    const price = document.getElementById('adPrice').value;
    const description = document.getElementById('adDescription').value;
    const contact = document.getElementById('adContact').value;
    
    const icons = {
        'sell': '📦',
        'rent': '🏠',
        'buy': '🔍'
    };
    
    const typeLabels = {
        'sell': 'For Sale',
        'rent': 'For Rent',
        'buy': 'Wanted'
    };
    
    const adHTML = `
        <div class="classified-card">
            <div class="classified-image">${icons[type]}</div>
            <div class="classified-content">
                <span class="classified-type ${type}">${typeLabels[type]}</span>
                <h4>${title}</h4>
                <div class="price">${price}</div>
                <p>${description}</p>
                <p><strong>Contact:</strong> ${contact}</p>
            </div>
        </div>
    `;
    
    const classifiedsContainer = document.getElementById('classifiedsContainer');
    classifiedsContainer.insertAdjacentHTML('afterbegin', adHTML);
    
    // Show success message
    const successMsg = document.getElementById('adSuccess');
    successMsg.textContent = 'Advertisement posted successfully!';
    successMsg.style.display = 'block';
    
    // Reset form
    event.target.reset();
    
    // Hide success message and close modal after 2 seconds
    setTimeout(() => {
        successMsg.style.display = 'none';
        closeModal('postAdModal');
    }, 2000);
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Add some interactive animations and initialization
document.addEventListener('DOMContentLoaded', function() {
    // Animate stats on load
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const finalNumber = parseInt(stat.textContent);
        let currentNumber = 0;
        const increment = finalNumber / 30;
        
        const timer = setInterval(() => {
            currentNumber += increment;
            if (currentNumber >= finalNumber) {
                currentNumber = finalNumber;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(currentNumber);
        }, 50);
    });

    // Add smooth scrolling for better UX
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Smooth transition effect
            document.querySelector('.main-content').style.opacity = '0.8';
            setTimeout(() => {
                document.querySelector('.main-content').style.opacity = '1';
            }, 200);
        });
    });

    // Add hover effects to cards
    const cards = document.querySelectorAll('.notice-card, .contact-card, .classified-card, .event-card, .business-card, .stat-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add loading animation for forms
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function() {
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Processing...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    });
});

// Utility function for formatting dates
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Utility function for validating forms
function validateForm(formData) {
    for (let key in formData) {
        if (!formData[key] || formData[key].trim() === '') {
            return false;
        }
    }
    return true;
}

// Function to show notifications
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        color: white;
        font-weight: bold;
        z-index: 3000;
        animation: slideIn 0.3s ease;
        background: ${type === 'success' ? '#2ecc71' : '#e74c3c'};
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
`;
document.head.appendChild(style);

// Enhanced admin functions with notifications
function enhancedPostNotice(event) {
    event.preventDefault();
    
    const formData = {
        title: document.getElementById('noticeTitle').value,
        type: document.getElementById('noticeType').value,
        content: document.getElementById('noticeContent').value,
        postedBy: document.getElementById('postedBy').value
    };
    
    if (!validateForm(formData)) {
        showNotification('Please fill all fields!', 'error');
        return;
    }
    
    postNotice(event);
    showNotification('Notice posted successfully!');
}

function enhancedPostEvent(event) {
    event.preventDefault();
    
    const formData = {
        title: document.getElementById('eventTitle').value,
        date: document.getElementById('eventDate').value,
        time: document.getElementById('eventTime').value,
        venue: document.getElementById('eventVenue').value,
        description: document.getElementById('eventDescription').value
    };
    
    if (!validateForm(formData)) {
        showNotification('Please fill all fields!', 'error');
        return;
    }
    
    postEvent(event);
    showNotification('Event added successfully!');
}

function enhancedPostAd(event) {
    event.preventDefault();
    
    const formData = {
        type: document.getElementById('adType').value,
        title: document.getElementById('adTitle').value,
        price: document.getElementById('adPrice').value,
        description: document.getElementById('adDescription').value,
        contact: document.getElementById('adContact').value
    };
    
    if (!validateForm(formData)) {
        showNotification('Please fill all fields!', 'error');
        return;
    }
    
    postAd(event);
    showNotification('Advertisement posted successfully!');
}





// modification
 const themeToggle = document.getElementById('themeToggle');

    // Load saved theme
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeToggle.textContent = isDark ? '☀️' : '🌙';
    });