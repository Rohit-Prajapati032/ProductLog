document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');

    console.log('Product ID from URL:', productId);

    const products = JSON.parse(localStorage.getItem('products')) || [];
    const product = products.find(p => p.id == productId);

    console.log('Product found:', product);

    const productDetails = document.getElementById('product-details');
    // productDetails.className = 'product-details';
    // productDetails.innerHTML = '';

    if (product) {
        const imgDiv = document.createElement('div');
        imgDiv.className = 'product-image';
        const img = document.createElement('img');
        img.src = product.image;
        img.alt = product.name;
        imgDiv.appendChild(img);
        productDetails.appendChild(imgDiv);
        const infoDiv = document.createElement('div');
        infoDiv.className = 'product-info';
        const h1 = document.createElement('h1');
        h1.textContent = product.name;
        const p = document.createElement('p');
        p.className= 'desc'
        p.textContent = product.description;
        infoDiv.appendChild(h1);
        infoDiv.appendChild(p);

        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'actions';
        const editBtn = document.createElement('button');
        editBtn.className = 'cart-btn';
        editBtn.textContent = 'Edit Product';

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'buy-btn';
        deleteBtn.textContent = 'Delete Product';

        actionsDiv.appendChild(editBtn);
        actionsDiv.appendChild(deleteBtn);

        infoDiv.appendChild(actionsDiv);
        productDetails.appendChild(infoDiv);



    } else {
        productDetails.innerHTML = '<p>Product not found.</p>';
    }


});