
function showSection(sectionId) {
            const currentActive = document.querySelector('.section.active');
            const targetSection = document.getElementById(sectionId);
            
            if (currentActive && currentActive !== targetSection) {
                currentActive.classList.remove('active');
            }
            
            // Show target section immediately
            targetSection.classList.add('active');
            
            // Navigatsiya menyusini yangilash
            const navLinks = document.querySelectorAll('.nav-menu a');
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            
            // Bosilgan linkni active qilish
            const clickedLink = document.querySelector(`[onclick="showSection('${sectionId}')"]`);
            if (clickedLink) {
                clickedLink.classList.add('active');
            }
        }
        
        // Form yuborish
        document.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Xabaringiz yuborildi! Tez orada javob beramiz.');
            this.reset();
        });