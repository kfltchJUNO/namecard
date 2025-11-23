document.addEventListener('DOMContentLoaded', () => {
    // Configuration
    const emailAddress = "ohejunho@naver.com"; // Updated with user provided email
    const wechatId = "kfltch_juno"; // Updated with user provided WeChat ID

    // Elements
    const emailBtn = document.getElementById('emailBtn');
    const wechatBtn = document.getElementById('wechatBtn');
    const contactActionBtn = document.getElementById('contactActionBtn');
    const toast = document.getElementById('toast');

    // Email Button Handler
    function openEmail() {
        // Check if mobile device
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

        if (isMobile) {
            // On mobile, use standard mailto which opens the default mail app (usually Gmail on Android)
            window.location.href = `mailto:${emailAddress}`;
        } else {
            // On desktop, force open Gmail compose window
            const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}`;
            window.open(gmailUrl, '_blank');
        }
    }

    if (emailBtn) {
        emailBtn.addEventListener('click', openEmail);
    }

    if (contactActionBtn) {
        contactActionBtn.addEventListener('click', openEmail);
    }

    // WeChat Copy Handler
    if (wechatBtn) {
        wechatBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(wechatId).then(() => {
                showToast("위챗 아이디가 복사되었습니다!");
            }).catch(err => {
                console.error('Failed to copy text: ', err);
                // Fallback for older browsers or if permission denied
                const textArea = document.createElement("textarea");
                textArea.value = wechatId;
                document.body.appendChild(textArea);
                textArea.select();
                try {
                    document.execCommand('copy');
                    showToast("위챗 아이디가 복사되었습니다!");
                } catch (err) {
                    console.error('Fallback copy failed', err);
                    showToast("복사에 실패했습니다.");
                }
                document.body.removeChild(textArea);
            });
        });
    }

    // Toast Notification
    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Add smooth reveal animation on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.timeline-item, .list-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
});
