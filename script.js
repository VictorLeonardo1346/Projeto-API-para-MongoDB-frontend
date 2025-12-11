const apiUrl = "http://localhost:3000/api/products";

// Carregar produtos
async function loadProducts() {
    const res = await fetch(apiUrl);
    const products = await res.json();

    const list = document.getElementById("product-list");
    list.innerHTML = "";

    products.forEach(prod => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${prod.name}</h3>
            <p><strong>Descrição:</strong> ${prod.description}</p>
            <p><strong>Preço:</strong> R$ ${Number(prod.price).toFixed(2)}</p>
            <p><strong>Quantidade:</strong> ${prod.quantity ?? 0}</p>

            <div class="btn-group">
                <button class="btn-edit" onclick="editProduct('${prod._id}')">Editar</button>
                <button class="btn-delete" onclick="deleteProduct('${prod._id}')">Excluir</button>
            </div>
        `;

        list.appendChild(card);
    });
}

// Adicionar produto
async function addProduct() {
    const name = document.getElementById("name").value.trim();
    const description = document.getElementById("description").value.trim();
    const price = document.getElementById("price").value.trim();
    const quantity = document.getElementById("quantity").value.trim();

    if (!name || !description || !price || !quantity) {
        alert("Preencha todos os campos!");
        return;
    }

    const product = {
        name,
        description,
        price: Number(price),
        quantity: Number(quantity)
    };

    const res = await fetch(apiUrl, {
        method: "POST",
        headers: { 
            "Content-Type": "application/json"
        },
        body: JSON.stringify(product)
    });

    if (!res.ok) {
        alert("Erro ao adicionar produto!");
        return;
    }

    document.getElementById("name").value = "";
    document.getElementById("description").value = "";
    document.getElementById("price").value = "";
    document.getElementById("quantity").value = "";

    loadProducts();
}

// Excluir
async function deleteProduct(id) {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
    loadProducts();
}

// Editar
async function editProduct(id) {
    const newName = prompt("Novo nome:");
    const newDesc = prompt("Nova descrição:");
    const newPrice = prompt("Novo preço:");
    const newQtd = prompt("Nova quantidade:");

    if (!newName || !newDesc || !newPrice || !newQtd) {
        alert("Todos os campos são obrigatórios!");
        return;
    }

    await fetch(`${apiUrl}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: newName,
            description: newDesc,
            price: Number(newPrice),
            quantity: Number(newQtd)
        })
    });

    loadProducts();
}

loadProducts();
