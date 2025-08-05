async function loadProducts() {
  const productList = document.getElementById('product-list');
  const loading = document.getElementById('loading');
  const chartCanvas = document.getElementById('priceChart');

  productList.innerHTML = '';
  loading.style.display = 'block';

  try {
    const response = await fetch('https://fakestoreapi.com/products?limit=6');
    if (!response.ok) throw new Error(`เกิดข้อผิดพลาด: ${response.status}`);

    const products = await response.json();
    loading.style.display = 'none';

    // แสดงรายการสินค้า
    products.forEach(product => {
      const li = document.createElement('li');
      li.innerHTML = `<strong>${product.title}</strong><br>ราคา: $${product.price}`;
      productList.appendChild(li);
    });

    // สร้างข้อมูลกราฟ
    const labels = products.map(p => p.title.slice(0, 20) + '...');
    const prices = products.map(p => p.price);

    new Chart(chartCanvas, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'ราคาสินค้า ($)',
          data: prices,
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: 'กราฟราคาสินค้า'
          }
        }
      }
    });

  } catch (error) {
    console.error(error);
    loading.innerText = 'ไม่สามารถโหลดข้อมูลได้';
  }
}
