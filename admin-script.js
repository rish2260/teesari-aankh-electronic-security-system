// Admin Dashboard JavaScript
class AdminDashboard {
    constructor() {
        this.contacts = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
        this.currentUser = null;
        // Removed authentication check for open access
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadDashboardData();
    }
    
    setupEventListeners() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }
        
        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.handleLogout());
        }
        
        // Navigation
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', () => this.switchSection(item.dataset.section));
        });
        
        // Export buttons
        const exportAllBtn = document.getElementById('exportAllBtn');
        if (exportAllBtn) {
            exportAllBtn.addEventListener('click', () => this.exportAllContacts());
        }
        
        const refreshContactsBtn = document.getElementById('refreshContactsBtn');
        if (refreshContactsBtn) {
            refreshContactsBtn.addEventListener('click', () => this.loadContacts());
        }
        
        // Settings forms
        const contactSettingsForm = document.getElementById('contactSettingsForm');
        if (contactSettingsForm) {
            contactSettingsForm.addEventListener('submit', (e) => this.updateContactSettings(e));
        }
        
        const emailSettingsForm = document.getElementById('emailSettingsForm');
        if (emailSettingsForm) {
            emailSettingsForm.addEventListener('submit', (e) => this.updateEmailSettings(e));
        }
    }
    
    handleLogin(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const errorMessage = document.getElementById('errorMessage');
        
        // Check credentials
        if (username === 'namit123' && password === '226021') {
            this.currentUser = { username, password };
            this.showDashboard();
            this.showMessage('Login successful!', 'success');
        } else {
            errorMessage.textContent = 'Invalid credentials. Please try again.';
            errorMessage.style.display = 'block';
        }
    }
    
    handleLogout() {
        // Clear authentication
        localStorage.removeItem('adminAuthenticated');
        localStorage.removeItem('adminLoginTime');
        
        this.currentUser = null;
        this.showLoginScreen();
        this.showMessage('Logged out successfully!', 'success');
        
        // Redirect to home page after logout
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }
    
    showLoginScreen() {
        document.getElementById('loginScreen').style.display = 'flex';
        document.getElementById('adminDashboard').style.display = 'none';
    }
    
    showDashboard() {
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('adminDashboard').style.display = 'grid';
    }
    
    switchSection(sectionId) {
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');
        
        // Update sections
        document.querySelectorAll('.admin-section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionId).classList.add('active');
        
        // Load section-specific data
        if (sectionId === 'contacts') {
            this.loadContacts();
        } else if (sectionId === 'analytics') {
            this.loadAnalytics();
        }
    }
    
    loadDashboardData() {
        this.updateStats();
        this.loadContacts();
    }
    
    updateStats() {
        const totalContacts = this.contacts.length;
        const totalViews = parseInt(localStorage.getItem('pageViews') || '0');
        const totalCalls = parseInt(localStorage.getItem('totalCalls') || '0');
        const totalDownloads = parseInt(localStorage.getItem('totalDownloads') || '0');
        
        document.getElementById('totalContacts').textContent = totalContacts;
        document.getElementById('totalViews').textContent = totalViews;
        document.getElementById('totalCalls').textContent = totalCalls;
        document.getElementById('totalDownloads').textContent = totalDownloads;
    }
    
    loadContacts() {
        const tableBody = document.getElementById('contactsTableBody');
        if (!tableBody) return;
        
        tableBody.innerHTML = '';
        
        if (this.contacts.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem;">No contact submissions yet</td></tr>';
            return;
        }
        
        this.contacts.forEach((contact, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${contact.firstName} ${contact.lastName}</td>
                <td>${contact.email}</td>
                <td>${contact.phone}</td>
                <td>${contact.service || 'N/A'}</td>
                <td>${new Date(contact.timestamp).toLocaleDateString()}</td>
                <td>
                    <button class="btn btn-primary" onclick="adminDashboard.viewContact(${index})">
                        <i class="fas fa-eye"></i> View
                    </button>
                    <button class="btn btn-secondary" onclick="adminDashboard.exportContact(${index})">
                        <i class="fas fa-download"></i> PDF
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }
    
    viewContact(index) {
        const contact = this.contacts[index];
        const modal = this.createModal('Contact Details', `
            <div style="line-height: 1.6;">
                <p><strong>Name:</strong> ${contact.firstName} ${contact.lastName}</p>
                <p><strong>Email:</strong> ${contact.email}</p>
                <p><strong>Phone:</strong> ${contact.phone}</p>
                <p><strong>Company:</strong> ${contact.company || 'N/A'}</p>
                <p><strong>Service:</strong> ${contact.service || 'N/A'}</p>
                <p><strong>Property Type:</strong> ${contact.propertyType || 'N/A'}</p>
                <p><strong>Budget:</strong> ${contact.budget || 'N/A'}</p>
                <p><strong>Message:</strong> ${contact.message}</p>
                <p><strong>Submitted:</strong> ${new Date(contact.timestamp).toLocaleString()}</p>
            </div>
        `);
        document.body.appendChild(modal);
    }
    
    exportContact(index) {
        const contact = this.contacts[index];
        this.generateContactPDF(contact);
    }
    
    exportAllContacts() {
        if (this.contacts.length === 0) {
            this.showMessage('No contacts to export', 'error');
            return;
        }
        
        this.generateAllContactsPDF();
    }
    
    generateContactPDF(contact) {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Header
        doc.setFontSize(20);
        doc.text('TEESARI AANKH Electronic Security System', 20, 20);
        doc.setFontSize(16);
        doc.text('Contact Form Submission', 20, 30);
        
        // Contact details
        doc.setFontSize(12);
        let y = 50;
        const details = [
            ['Name:', `${contact.firstName} ${contact.lastName}`],
            ['Email:', contact.email],
            ['Phone:', contact.phone],
            ['Company:', contact.company || 'N/A'],
            ['Service:', contact.service || 'N/A'],
            ['Property Type:', contact.propertyType || 'N/A'],
            ['Budget:', contact.budget || 'N/A'],
            ['Message:', contact.message],
            ['Submitted:', new Date(contact.timestamp).toLocaleString()]
        ];
        
        details.forEach(([label, value]) => {
            doc.text(label, 20, y);
            doc.text(value, 80, y);
            y += 8;
        });
        
        // Footer
        doc.setFontSize(10);
        doc.text('Generated on: ' + new Date().toLocaleString(), 20, doc.internal.pageSize.height - 20);
        
        doc.save(`contact-${contact.firstName}-${contact.lastName}.pdf`);
        
        // Update download count
        const downloads = parseInt(localStorage.getItem('totalDownloads') || '0') + 1;
        localStorage.setItem('totalDownloads', downloads.toString());
        this.updateStats();
    }
    
    generateAllContactsPDF() {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Header
        doc.setFontSize(20);
        doc.text('TEESARI AANKH Electronic Security System', 20, 20);
        doc.setFontSize(16);
        doc.text('All Contact Form Submissions', 20, 30);
        
        // Table headers
        doc.setFontSize(10);
        const headers = ['Name', 'Email', 'Phone', 'Service', 'Date'];
        const colWidths = [40, 50, 30, 30, 30];
        let x = 20;
        
        headers.forEach((header, i) => {
            doc.text(header, x, 50);
            x += colWidths[i];
        });
        
        // Table data
        let y = 60;
        this.contacts.forEach(contact => {
            if (y > 280) {
                doc.addPage();
                y = 20;
            }
            
            x = 20;
            const rowData = [
                `${contact.firstName} ${contact.lastName}`,
                contact.email,
                contact.phone,
                contact.service || 'N/A',
                new Date(contact.timestamp).toLocaleDateString()
            ];
            
            rowData.forEach((data, i) => {
                doc.text(data.substring(0, 20), x, y);
                x += colWidths[i];
            });
            
            y += 8;
        });
        
        // Footer
        doc.setFontSize(10);
        doc.text('Generated on: ' + new Date().toLocaleString(), 20, doc.internal.pageSize.height - 20);
        
        doc.save('all-contacts.pdf');
        
        // Update download count
        const downloads = parseInt(localStorage.getItem('totalDownloads') || '0') + 1;
        localStorage.setItem('totalDownloads', downloads.toString());
        this.updateStats();
    }
    
    loadAnalytics() {
        // Simulate analytics data
        this.updatePageViewsChart();
        this.updateSourcesChart();
    }
    
    updatePageViewsChart() {
        const canvas = document.getElementById('viewsChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const data = {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Page Views',
                data: [120, 190, 300, 500, 200, 300],
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                tension: 0.4
            }]
        };
        
        // Simple chart implementation
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 2;
        ctx.beginPath();
        
        const maxValue = Math.max(...data.datasets[0].data);
        const stepX = canvas.width / (data.labels.length - 1);
        const stepY = canvas.height / maxValue;
        
        data.datasets[0].data.forEach((value, index) => {
            const x = index * stepX;
            const y = canvas.height - (value * stepY);
            
            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });
        
        ctx.stroke();
    }
    
    updateSourcesChart() {
        const canvas = document.getElementById('sourcesChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const data = {
            labels: ['Website', 'Facebook', 'Referral', 'Direct'],
            datasets: [{
                data: [40, 30, 20, 10],
                backgroundColor: ['#667eea', '#764ba2', '#e74c3c', '#27ae60']
            }]
        };
        
        // Simple pie chart implementation
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(centerX, centerY) - 20;
        
        let currentAngle = 0;
        data.datasets[0].data.forEach((value, index) => {
            const sliceAngle = (value / 100) * 2 * Math.PI;
            
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
            ctx.lineTo(centerX, centerY);
            ctx.fillStyle = data.datasets[0].backgroundColor[index];
            ctx.fill();
            
            currentAngle += sliceAngle;
        });
    }
    
    updateContactSettings(e) {
        e.preventDefault();
        const phone = document.getElementById('adminPhone').value;
        const email = document.getElementById('adminEmail').value;
        const address = document.getElementById('adminAddress').value;
        
        // Save to localStorage
        localStorage.setItem('adminPhone', phone);
        localStorage.setItem('adminEmail', email);
        localStorage.setItem('adminAddress', address);
        
        this.showMessage('Contact settings updated successfully!', 'success');
    }
    
    updateEmailSettings(e) {
        e.preventDefault();
        const smtpHost = document.getElementById('smtpHost').value;
        const smtpPort = document.getElementById('smtpPort').value;
        const smtpUser = document.getElementById('smtpUser').value;
        const smtpPass = document.getElementById('smtpPass').value;
        
        // Save to localStorage
        localStorage.setItem('smtpHost', smtpHost);
        localStorage.setItem('smtpPort', smtpPort);
        localStorage.setItem('smtpUser', smtpUser);
        localStorage.setItem('smtpPass', smtpPass);
        
        this.showMessage('Email settings updated successfully!', 'success');
    }
    
    createModal(title, content) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${title}</h3>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    ${content}
                </div>
            </div>
        `;
        
        // Close modal functionality
        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.remove();
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
        
        return modal;
    }
    
    showMessage(message, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = message;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.remove();
        }, 3000);
    }
}

// Initialize admin dashboard
const adminDashboard = new AdminDashboard();

// Make functions globally available
window.adminDashboard = adminDashboard;
