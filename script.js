let productsData = [];

async function getProducts() {
	const res = await fetch("https://dummyjson.com/products?limit=30");
	const data = await res.json();

	productsData = data.products;

	productsData.sort((a, b) => a.title.localeCompare(b.title));

	render(productsData);
}

function render(products) {
	const box = document.getElementById("products");
	box.innerHTML = "";

	products.forEach(p => {
		box.innerHTML += `
			<div class="just-product">
				<img src="${p.thumbnail}" class="just-img" />
				<h3 class="just-name">${p.title}</h3>
				<p class="just-price">USD$.${p.price}</p>
			</div>
		`;
	});
}

function sortByPriceAsc(){
	render([...productsData].sort((a,b)=>a.price-b.price));
}

function sortByPriceDesc(){
	render([...productsData].sort((a,b)=>b.price-a.price));
}

getProducts();