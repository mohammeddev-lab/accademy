document.addEventListener("DOMContentLoaded", function () {
    const navToggler = document.getElementById('navToggler');
    const dropDowns = document.querySelectorAll('.dropdown > a');
    navToggler.addEventListener('click', function () {
        const navbar = document.querySelector('.nav-menu');
        navbar.classList.toggle('expand');
        console.log('navToggler');
    });

    // prevent dropdown href
    dropDowns.forEach((d => {
        d.addEventListener('click', e => e.preventDefault());
        console.log('clicked');
    }));

    // Horizontal scroll for review list
    const reviewList = document.querySelector('.review-list');
    if (reviewList) {
        let isDown = false;
        let startX;
        let scrollLeft;

        reviewList.addEventListener('mousedown', (e) => {
            isDown = true;
            reviewList.classList.add('active');
            startX = e.pageX - reviewList.offsetLeft;
            scrollLeft = reviewList.scrollLeft;
        });

        reviewList.addEventListener('mouseleave', () => {
            isDown = false;
            reviewList.classList.remove('active');
        });

        reviewList.addEventListener('mouseup', () => {
            isDown = false;
            reviewList.classList.remove('active');
        });

        reviewList.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - reviewList.offsetLeft;
            const walk = (x - startX) * 2; // Adjust scroll speed
            reviewList.scrollLeft = scrollLeft - walk;
        });
    }

});