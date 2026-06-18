document.addEventListener('DOMContentLoaded', () => {
  
  // Custom Smooth Scrolling Integration for Header links
  const navigationLinks = document.querySelectorAll('.nav-bar a[href^="#"]');
  
  navigationLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetHash = this.getAttribute('href');
      
      // Allow default behavior if it's a structural fallback empty hash
      if (targetHash === '#') return;
      
      e.preventDefault();
      const destinationElement = document.querySelector(targetHash);
      
      if (destinationElement) {
        const headerHeight = document.querySelector('header').offsetHeight;
        const targetPosition = destinationElement.getBoundingClientRect().top + window.scrollY - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

});