// كود جافاسكريبت لموقع متجر Zond Zik

document.addEventListener('DOMContentLoaded', function() {
    console.log('تم تحميل موقع متجر Zond Zik بنجاح!');
    
    // إضافة تأثير سلس للتنقل بين الأقسام
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });
    
    // إضافة تأثير عند النقر على أزرار الشراء
    const buyButtons = document.querySelectorAll('.buy-btn');
    
    buyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productName = this.parentElement.querySelector('h3').textContent;
            const productPrice = this.parentElement.querySelector('.price').textContent;
            
            alert(`شكراً لاهتمامك بمنتج: ${productName}\nالسعر: ${productPrice}\nسيتم توجيهك إلى صفحة الطلب على فيسبوك`);
            
            // يمكن إضافة رابط صفحة الفيسبوك هنا
            // window.open('https://facebook.com/zondzik', '_blank');
        });
    });
    
    // إضافة تأثير عند التمرير على الروابط الاجتماعية
    const socialLinks = document.querySelectorAll('.social-links a');
    
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(-10px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
    
    // إضافة تأثير عند إرسال النموذج
    const contactForm = document.querySelector('.contact-form form');
    
    if(contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('شكراً لك! تم استلام رسالتك وسيتم الرد عليك قريباً.');
            this.reset();
        });
    }
    
    // إضافة تأثير التمرير للرأس
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
});