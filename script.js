document.addEventListener('DOMContentLoaded', function () {
    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach(function (dropdown) {
        const btn = dropdown.querySelector('.dropdown-btn');
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            dropdown.classList.toggle('open');
        });
    });
    document.addEventListener('click', function (e) {
        dropdowns.forEach(function (dropdown) {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('open');
            }
        });
    });
});