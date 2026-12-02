document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const products = document.querySelectorAll(".product-card");
    const categoryLinks = document.querySelectorAll("[data-filter-link]");
    const noProducts = document.getElementById("noProducts");

    function filterProducts(category) {
        let visibleCount = 0;

        products.forEach(product => {
            const matches =
                category === "all" ||
                product.dataset.category === category;

            product.style.display = matches ? "flex" : "none";

            if (matches) visibleCount++;
        });

        noProducts.style.display =
            visibleCount === 0 ? "block" : "none";

        filterButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === category
            );
        });
    }

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterProducts(button.dataset.filter);
        });
    });

    categoryLinks.forEach(link => {
        link.addEventListener("click", () => {
            filterProducts(link.dataset.filterLink);
        });
    });
});