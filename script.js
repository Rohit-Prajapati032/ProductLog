const productName = document.getElementById('input-productName');
const productDescription = document.getElementById('description');
const addProductsButton = document.getElementById('addProducts');


// window.addEventListener('load', renderProducts);
window.addEventListener('load', () => {
    const productsContainer = document.getElementById('products');
    if (productsContainer) renderProducts();
});




function renderProducts() {
    const productsContainer = document.getElementById('products');
    if (!productsContainer) return; // Exit if not on this page
    const products = JSON.parse(localStorage.getItem('products')) || [];
    productsContainer.innerHTML = '';

    if (products.length === 0) {
        productsContainer.innerHTML = '<p>No products available.</p>';
        return;
    }

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'card';

        const img = document.createElement('img');
        img.src = product.image;
        img.alt = product.name;

        const h3 = document.createElement('h3');
        h3.textContent = product.name;

        const button = document.createElement('button');
        button.textContent = 'Product Details';
        button.addEventListener('click', () => productDetails(product.id));

        productCard.appendChild(img);
        productCard.appendChild(h3);
        productCard.appendChild(button);
        productCard.addEventListener('click', () => {
            window.location.href = `productDetails.html?id=${product.id}`

            // const products = JSON.parse(localStorage.getItem('products')) || [];
            // const selectedProduct = products.find(p => p.id === product.id);
            // const productDetails = {
            //     name: selectedProduct.name,
            //     description: selectedProduct.description,
            //     image: selectedProduct.image
            // };
            // console.log(productDetails);
        });


        productsContainer.appendChild(productCard);
    });
}



function addProduct(event) {
    event.preventDefault();
    const name = productName.value;
    const description = productDescription.value;
    const image = 'https://images.unsplash.com/photo-1517705008128-361805f42e86'; // Placeholder image path

    const newProduct = {
        id: Date.now(),
        name: name,
        description: description,
        image: image
    };

    const products = JSON.parse(localStorage.getItem('products')) || [];
    products.push(newProduct);
    console.log(newProduct);
    localStorage.setItem('products', JSON.stringify(products));

    // Clear form fields
    productName.value = '';
    productDescription.value = '';
    window.location.href = 'index.html';
}



if (addProductsButton) {
    addProductsButton.addEventListener('click', addProduct);
}






// console.log(productName, imageInput, preview, productDescription);
