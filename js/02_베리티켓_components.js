function createStarRating(rating) {
    const filled = Math.floor(rating);
    const empty = 5 - filled;

    return "★".repeat(filled) + "☆".repeat(empty);
}

export function createProductCard(product) {
    return `
        <a href="02_베리티켓_product-detail.html" class="product-item">
            <img src="${product.thumbnail}" alt="${product.title}" class="thumbnail">

            <div class="info">
                <span class="category">${product.category}</span>
                <h3 class="title">${product.title}</h3>
                <p class="price">₩${product.price.toLocaleString()}~</p>
                <p class="rating">
                    ${createStarRating(product.averageRating)}
                    (${product.averageRating})
                </p>
            </div>
        </a>
    `;
}