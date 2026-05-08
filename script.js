document.addEventListener('DOMContentLoaded', function() {
    // ========== PROGRESS BARS ==========
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fills = entry.target.querySelectorAll('.skill-progress-fill');
                fills.forEach(fill => {
                    let w = fill.getAttribute('data-width');
                    if (w && fill.style.width !== w + '%') {
                        fill.style.width = w + '%';
                    }
                });
            }
        });
    }, { threshold: 0.2 });
    
    document.querySelectorAll('.skill-card-new').forEach(card => observer.observe(card));
    if (document.querySelector('.skills-section')) observer.observe(document.querySelector('.skills-section'));
    
    // ========== TYPEWRITER ==========
    const roles = ["Backend Developer", "ASP.NET Core Dev", "Fresh Graduate", "Future Software Engineer"];
    let r = 0, c = 0, del = false;
    const span = document.querySelector('.typed-text');
    if (span) {
        function type() {
            let full = roles[r];
            if (del) {
                span.textContent = full.substring(0, c - 1);
                c--;
            } else {
                span.textContent = full.substring(0, c + 1);
                c++;
            }
            if (!del && c === full.length) {
                del = true;
                setTimeout(type, 1800);
                return;
            }
            if (del && c === 0) {
                del = false;
                r = (r + 1) % roles.length;
                setTimeout(type, 400);
                return;
            }
            setTimeout(type, del ? 45 : 85);
        }
        type();
    }
    
    // ========== HIRE ME SCROLL ==========
    document.querySelectorAll('.hire-me-btn').forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    // ========== LIVE DEMO MODAL ==========
    const modal = document.getElementById('devModal');
    const closeBtn = document.querySelector('.modal-close-btn');
    
    function openModal() {
        if (modal) modal.style.display = 'flex';
    }
    
    function closeModal() {
        if (modal) modal.style.display = 'none';
    }
    
    document.querySelectorAll('.live-demo-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            openModal();
        });
    });
    
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    
    window.addEventListener('click', function(e) {
        if (e.target === modal) closeModal();
    });
    
    // ========== FORMPREE FORM ==========
    const form = document.getElementById('contactForm');
    const successMsg = document.getElementById('formSuccessMessage');
    const errorMsg = document.getElementById('formErrorMessage');
    
    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            const submitBtn = form.querySelector('button');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
            submitBtn.disabled = true;
            successMsg.classList.add('d-none');
            errorMsg.classList.add('d-none');
            const formData = new FormData(form);
            try {
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });
                if (response.ok) {
                    successMsg.classList.remove('d-none');
                    form.reset();
                    setTimeout(() => successMsg.classList.add('d-none'), 5000);
                } else {
                    errorMsg.textContent = 'Failed to send. Please try again.';
                    errorMsg.classList.remove('d-none');
                }
            } catch (error) {
                errorMsg.textContent = 'Network error. Please check your connection.';
                errorMsg.classList.remove('d-none');
            } finally {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
    }
});