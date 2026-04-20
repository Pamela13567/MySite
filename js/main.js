document.addEventListener('DOMContentLoaded', () => {
	const product = {
		name: "Кроссовки Noname Air Max (White Edition)", price: 12990,
		currency: "₸."
	};
	const titleNode = document.getElementById('title');
	const priceNode = document.getElementById('price');
	const buyBtn = document.getElementById('buy-btn');
	if (titleNode && priceNode) {
		renderProduct(product, titleNode, priceNode);
	}
	if (buyBtn) {
		buyBtn.addEventListener('click', () => {
			alert(`Товар ${product.name} добавлен в корзину!`);
		});
	}
});
function renderProduct(data, titleElement, priceElement) {
	titleElement.textContent = data.name;
	priceElement.textContent = `${data.price.toLocaleString()} ${data.currency}`;
}
