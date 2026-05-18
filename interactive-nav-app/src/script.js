document.addEventListener('DOMContentLoaded', function() {
    const nav = document.querySelector('#navbar');
    const menuItems = document.querySelectorAll('#navbar a');

    // Change the background color of the navigation menu on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Add hover effect for menu items
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            item.classList.add('hover');
        });

        item.addEventListener('mouseleave', function() {
            item.classList.remove('hover');
        });
    });
});