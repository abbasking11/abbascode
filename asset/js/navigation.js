// Navigation JS - Handle sidebar, active states, and page transitions
document.addEventListener('DOMContentLoaded', function() {
    // DOM elements
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.querySelector('.sidebar');
    const navItems = document.querySelectorAll('.nav-item');
    const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
    
    // Set active navigation item based on current page
    function setActiveNavItem() {
        navItems.forEach(item => {
            const link = item.querySelector('a');
            const href = link.getAttribute('href');
            
            // Remove active class from all items
            item.classList.remove('active');
            
            // Check if this link matches the current page
            if (href === currentPage) {
                item.classList.add('active');
            }
            
            // Special case for index page
            if (currentPage === 'index.html' || currentPage === '') {
                if (href === 'pages/dashboard.html') {
                    item.classList.add('active');
                }
            }
        });
    }
    
    // Toggle sidebar on mobile
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
            
            // Update toggle icon
            const icon = this.querySelector('i');
            if (sidebar.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // Close sidebar when clicking on a link (mobile)
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
                if (sidebarToggle) {
                    const icon = sidebarToggle.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });
    
    // Close sidebar when clicking outside (mobile)
    document.addEventListener('click', function(event) {
        if (window.innerWidth <= 768 && sidebar.classList.contains('active')) {
            const isClickInsideSidebar = sidebar.contains(event.target);
            const isClickOnToggle = sidebarToggle && sidebarToggle.contains(event.target);
            
            if (!isClickInsideSidebar && !isClickOnToggle) {
                sidebar.classList.remove('active');
                if (sidebarToggle) {
                    const icon = sidebarToggle.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            sidebar.classList.remove('active');
            if (sidebarToggle) {
                const icon = sidebarToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });
    
    // Initialize active state
    setActiveNavItem();
    
    // Add smooth page transitions
    document.querySelectorAll('a[href$=".html"]').forEach(link => {
        link.addEventListener('click', function(e) {
            // Skip external links and anchor links
            if (this.href.includes('http') || this.getAttribute('href').startsWith('#')) {
                return;
            }
            
            // Don't intercept if it's a logout link
            if (this.classList.contains('logout-btn')) {
                return;
            }
            
            e.preventDefault();
            const href = this.getAttribute('href');
            
            // Add loading state to main content
            const mainContent = document.querySelector('.main-content');
            if (mainContent) {
                mainContent.style.opacity = '0.7';
                mainContent.style.transition = 'opacity 0.3s';
            }
            
            // Simulate loading delay for better UX
            setTimeout(() => {
                window.location.href = href;
            }, 300);
        });
    });
    
    // Handle browser back/forward buttons
    window.addEventListener('popstate', function() {
        setActiveNavItem();
    });
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Toggle sidebar with Ctrl/Cmd + B
        if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
            e.preventDefault();
            if (sidebarToggle) {
                sidebarToggle.click();
            }
        }
        
        // Navigate to dashboard with Ctrl/Cmd + 1
        if ((e.ctrlKey || e.metaKey) && e.key === '1') {
            e.preventDefault();
            window.location.href = 'dashboard.html';
        }
        
        // Navigate to timesheet with Ctrl/Cmd + 2
        if ((e.ctrlKey || e.metaKey) && e.key === '2') {
            e.preventDefault();
            window.location.href = 'my-timesheet.html';
        }
        
        // Navigate to courses with Ctrl/Cmd + 3
        if ((e.ctrlKey || e.metaKey) && e.key === '3') {
            e.preventDefault();
            window.location.href = 'my-course.html';
        }
    });
    
    // Add page load animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
    
    // Initialize tooltips for sidebar (when collapsed)
    function initSidebarTooltips() {
        if (window.innerWidth <= 1024 && window.innerWidth > 768) {
            navItems.forEach(item => {
                const link = item.querySelector('a');
                const tooltipText = link.querySelector('span').textContent;
                
                // Remove existing tooltip
                link.removeAttribute('title');
                
                // Add new tooltip
                link.setAttribute('title', tooltipText);
            });
        } else {
            // Remove tooltips when sidebar is expanded
            navItems.forEach(item => {
                const link = item.querySelector('a');
                link.removeAttribute('title');
            });
        }
    }
    
    // Initialize tooltips
    initSidebarTooltips();
    
    // Update tooltips on resize
    window.addEventListener('resize', initSidebarTooltips);
});