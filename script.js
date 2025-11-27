// Smooth Scroll untuk Navigasi
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Portfolio Projects Interaction
document.addEventListener('DOMContentLoaded', function() {
    const projects = document.querySelectorAll('.project');
    
    projects.forEach((project, index) => {
        project.addEventListener('click', function() {
            const projectTitles = [
                'Website E-commerce Modern',
                'Aplikasi Mobile Task Manager', 
                'Dashboard Analytics Dashboard'
            ];
            
            const projectDescriptions = [
                'Website e-commerce dengan fitur keranjang belanja dan pembayaran',
                'Aplikasi manajemen tugas dengan fitur drag-drop dan reminder',
                'Dashboard analitik dengan visualisasi data real-time'
            ];
            
            alert(`${projectTitles[index]}\n\n${projectDescriptions[index]}`);
        });
    });
});

// Contact Form Handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (!name || !email || !message) {
                alert('Harap isi semua field!');
                return;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Format email tidak valid!');
                return;
            }
            
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Mengirim...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert(`Terima kasih ${name}! Pesan Anda telah dikirim. Saya akan membalas segera ke ${email}`);
                this.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
    
    // Contact info click effects
    const contactInfo = document.querySelectorAll('.contact-info p');
    contactInfo.forEach(info => {
        info.addEventListener('click', function() {
            const text = this.textContent;
            
            if (text.includes('Email')) {
                navigator.clipboard.writeText('fajardika27654@gmail.com');
                alert('Email berhasil disalin: fajardika27654@gmail.com');
            } else if (text.includes('Phone')) {
                navigator.clipboard.writeText('0815-1577-9040');
                alert('Nomor telepon berhasil disalin: 0815-1577-9040');
            } else if (text.includes('Location')) {
                alert('Lokasi: Kediri, Indonesia');
            }
        });
    });
});

// Profile Image Click Effect
document.addEventListener('DOMContentLoaded', function() {
    const profileImg = document.querySelector('#home img');
    
    if (profileImg) {
        profileImg.addEventListener('click', function() {
            alert('Halo! Senang bertemu dengan Anda! 👋\n\nSaya Fajar, Frontend Developer pemula yang bersemangat!');
        });
    }
});

// Dark Mode Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Dark mode variables
    const darkModeToggle = document.createElement('button');
    const body = document.body;
    
    // Create dark mode toggle button
    darkModeToggle.innerHTML = `
        <span class="dark-mode-icon">🌙</span>
        <span class="light-mode-icon">☀️</span>
    `;
    darkModeToggle.className = 'dark-mode-toggle';
    document.body.appendChild(darkModeToggle);
    
    // Check for saved theme preference or prefer-color-scheme
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    const savedTheme = localStorage.getItem('theme');
    
    // Set initial theme
    if (savedTheme === 'dark' || (!savedTheme && prefersDarkScheme.matches)) {
        enableDarkMode();
    } else {
        disableDarkMode();
    }
    
    // Toggle dark mode on button click
    darkModeToggle.addEventListener('click', function() {
        if (body.classList.contains('dark-mode')) {
            disableDarkMode();
        } else {
            enableDarkMode();
        }
    });
    
    // Listen for system theme changes
    prefersDarkScheme.addEventListener('change', (e) => {
        if (!savedTheme) { // Only auto-switch if user hasn't manually set preference
            if (e.matches) {
                enableDarkMode();
            } else {
                disableDarkMode();
            }
        }
    });
    
    function enableDarkMode() {
        body.classList.add('dark-mode');
        darkModeToggle.classList.add('active');
        localStorage.setItem('theme', 'dark');
        
        // Update meta theme color for mobile browsers
        updateThemeColor('#121212');
    }
    
    function disableDarkMode() {
        body.classList.remove('dark-mode');
        darkModeToggle.classList.remove('active');
        localStorage.setItem('theme', 'light');
        
        // Update meta theme color for mobile browsers
        updateThemeColor('#ffffff');
    }
    
    function updateThemeColor(color) {
        let metaThemeColor = document.querySelector("meta[name=theme-color]");
        if (!metaThemeColor) {
            metaThemeColor = document.createElement('meta');
            metaThemeColor.name = 'theme-color';
            document.head.appendChild(metaThemeColor);
        }
        metaThemeColor.content = color;
    }
});

// Welcome Alert
window.onload = function() {
    setTimeout(() => {
        alert("Selamat datang di Portfolio Fajar Kencana Mahardika! 🚀");
    }, 500);
};

// Scroll Progress Bar
document.addEventListener('DOMContentLoaded', function() {
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
});

// Scroll Reveal Animation
document.addEventListener('DOMContentLoaded', function() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        observer.observe(element);
    });
});