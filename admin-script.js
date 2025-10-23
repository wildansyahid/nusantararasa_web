const $ = (id) => document.getElementById(id) || null;

// Utility untuk format Rupiah
const formatRupiah = (num) => {
    try {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);
    } catch (e) {
        return 'Rp ' + (num || 0);
    }
};

let orders = [];

// FUNGSI UTAMA: Mengambil dan Merender Pesanan
function renderOrders() {
    const container = $('ordersContainer');
    const loading = $('loadingMessage');
    const totalCountEl = $('totalOrderCount');
    
    // Mengambil data dari Local Storage
    orders = JSON.parse(localStorage.getItem('admin_orders') || '[]');
    
    if (loading) loading.style.display = 'none';

    if (orders.length === 0) {
        container.innerHTML = `
            <div class="text-center py-20 text-gray-500 bg-white rounded-lg shadow-xl">
                <i class="fas fa-inbox text-6xl mb-4"></i>
                <h2 class="text-2xl font-bold text-gray-800">Tidak Ada Pesanan Baru</h2>
                <p>Semua pesanan sudah diurus atau belum ada pesanan yang masuk.</p>
            </div>
        `;
        if (totalCountEl) totalCountEl.textContent = '0';
        return;
    }
    
    if (totalCountEl) totalCountEl.textContent = orders.length;
    container.innerHTML = ''; 

    // Urutkan pesanan dari yang terbaru (ID terbesar)
    orders.sort((a, b) => b.id - a.id);

    orders.forEach((order, index) => {
        const orderCard = document.createElement('div');
        
        let statusClass;
        if (order.status === 'Menunggu Diproses') {
            statusClass = 'status-badge-pending';
        } else if (order.status === 'Sedang Diproses') {
            statusClass = 'status-badge-processing';
        } else {
            statusClass = 'status-badge-done';
        }

        orderCard.className = 'admin-card transition duration-300 hover:shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0';
        orderCard.innerHTML = `
            <div>
                <span class="text-sm font-semibold text-primary">Order ID: #${order.id % 10000}</span>
                <p class="text-lg font-bold text-gray-800 mt-1">${formatRupiah(order.total)}</p>
                <p class="text-sm text-gray-500">${order.date}</p>
            </div>
            <div class="flex items-center space-x-4">
                <span class="px-3 py-1 text-xs font-semibold rounded-full ${statusClass}">
                    ${order.status}
                </span>
                <button 
                    onclick="showDetail(${index})" 
                    class="bg-gray-200 text-gray-700 px-3 py-1 rounded hover:bg-primary hover:text-white transition text-sm">
                    Lihat Detail (${order.items.length} item)
                </button>
                <select onchange="updateStatus(${index}, this.value)" class="p-1 border rounded text-sm bg-white">
                    <option value="Menunggu Diproses" ${order.status === 'Menunggu Diproses' ? 'selected' : ''}>Menunggu Diproses</option>
                    <option value="Sedang Diproses" ${order.status === 'Sedang Diproses' ? 'selected' : ''}>Sedang Diproses</option>
                    <option value="Selesai" ${order.status === 'Selesai' ? 'selected' : ''}>Selesai</option>
                </select>
            </div>
        `;
        container.appendChild(orderCard);
    });
}

// FUNGSI: Memperbarui Status Pesanan
function updateStatus(index, newStatus) {
    if (orders[index]) {
        orders[index].status = newStatus;
        localStorage.setItem('admin_orders', JSON.stringify(orders));
        renderOrders(); 
        console.log(`Status Order ID #${orders[index].id % 10000} diubah menjadi: ${newStatus}`);
    }
}

// FUNGSI: Menampilkan Detail Pesanan di Modal
function showDetail(index) {
    const order = orders[index];
    if (!order) return;

    const modal = $('detailModal');
    const detailContent = $('detailContent');
    const detailOrderId = $('detailOrderId');

    detailOrderId.textContent = `#${order.id % 10000}`;
    
    let htmlContent = `
        <p class="text-md font-semibold text-gray-700">Tanggal: ${order.date}</p>
        <p class="text-md font-semibold text-gray-700">Status: 
            <span class="px-2 py-0.5 text-xs font-bold rounded-full text-primary border border-primary">${order.status}</span>
        </p>
        <h4 class="text-lg font-extrabold text-gray-800 mt-4 border-t pt-3">Isi Pesanan:</h4>
        <ul class="divide-y divide-gray-100">
    `;

    order.items.forEach(item => {
        const subtotal = item.qty * item.price;
        htmlContent += `
            <li class="flex justify-between py-2 text-sm">
                <span class="font-medium text-gray-600">${item.qty}x ${item.name}</span>
                <span class="font-semibold text-gray-800">${formatRupiah(subtotal)}</span>
            </li>
        `;
    });

    htmlContent += `
        </ul>
        <div class="flex justify-between mt-4 pt-3 border-t-2 border-primary/50">
            <span class="text-xl font-extrabold text-gray-800">TOTAL:</span>
            <span class="text-2xl font-extrabold text-primary">${formatRupiah(order.total)}</span>
        </div>
    `;

    detailContent.innerHTML = htmlContent;
    modal.classList.remove('hidden');
    modal.style.display = 'flex';
}

// FUNGSI: Hapus Semua Data (untuk demo/reset)
function clearAllData() {
    if (confirm('Yakin ingin menghapus SEMUA data pesanan? Tindakan ini tidak dapat dibatalkan.')) {
        localStorage.removeItem('admin_orders');
        orders = [];
        renderOrders();
        alert('Semua data pesanan telah dihapus.');
    }
}

// Export fungsi ke window agar bisa dipanggil dari HTML
window.renderOrders = renderOrders; 
window.updateStatus = updateStatus;
window.showDetail = showDetail;
window.clearAllData = clearAllData;