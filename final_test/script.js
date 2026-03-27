let products = JSON.parse(localStorage.getItem('products')) || [];
let editingId = null;
let delId = null;

const formTitle = document.getElementById('formTitle');
const editId = document.getElementById('editId');
const iName = document.getElementById('iName');
const iPrice = document.getElementById('iPrice');
const iStock = document.getElementById('iStock');
const tbody = document.getElementById('tbody');
const emptyState = document.getElementById('emptyState');
const btnSubmit = document.getElementById('btnSubmit');
const resetBtn = document.getElementById('resetBtn');
const totalBadge = document.getElementById('totalBadge');
const modal = document.getElementById('modal');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');

function saveToLocal() {
    localStorage.setItem('products', JSON.stringify(products));
}

function formatMoney(money) {
    return money.toLocaleString('vi-VN') + " VNĐ";
}

function resetForm() {
    iName.value = '';
    iPrice.value = '';
    iStock.value = '';
    btnSubmit.textContent = 'Thêm sản phẩm mới';
    formTitle.textContent = 'Thêm sản phẩm mới';
    resetBtn.textContent = 'Làm mới';
}

function validate() {
    let pName = iName.value.trim();
    let pPrice = iPrice.value;
    let pStock = iStock.value;

    isValid = true;
    if (!pName) {
        alert("Vui lòng nhập tên sản phẩm");
        isValid = false;
    }
    products.forEach((p) => {
        if (p.name === pName) {
            alert('Tên sản phẩm đã tồn tại');
            isValid = false;
        }
    });

    if (Number(pPrice) < 0) {
        alert('Giá phải là số dương lớn hơn 0');
        isValid = false;
    }

    if (Number(pStock) < 0) {
        alert('Tồn kho phải là số nguyên lớn hơn hoặc bằng 0.');
        isValid = false;
    }
    if (isValid == false) return null;
    return { pName, pPrice, pStock };
}

function submitForm() {
    if (editingId == null) {
        addProduct();
    } else {
        updateProduct(editingId);
    }
    renderList();
    resetForm();
    saveToLocal();
}


function renderProduct(product, index) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <tr id="row-SPJ806NEC">
            <td>${index + 1}</td>
            <td class="td-name">${product.name}</td>
            <td class="td-price">${formatMoney(Number(product.price))}</td>
            <td class="center" style="font-weight: 700">${product.stock}</td>
            <td>
                <div class="td-actions">
                <button class="btn btn-sm btn-edit" onclick = "editProduct(${product.id})">✏ Sửa</button>
                <button class="btn btn-sm btn-del" onclick = "handleDel(${product.id})">✕ Xóa</button>
                </div>
            </td>
        </tr>
    `;
    return tr;
}

function renderList() {
    tbody.innerHTML = '';
    if (products.length === 0) {
        emptyState.style.display = 'block';
        return;
    }
    emptyState.style.display = 'none';
    products.forEach((product, index) => {
        let row = renderProduct(product, index);
        tbody.appendChild(row);
    });
}

function addProduct() {
    let product = validate();
    if (!product) return;
    let newProduct = {
        id: products.length === 0 ? 1 : products[products.length - 1].id + 1,
        name: product.pName,
        price: product.pPrice,
        stock: product.pStock
    }

    products.push(newProduct);
    updateBadge();
    alert('Thêm sản phẩm thành công!');
}

function editProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    iName.value = product.name;
    iPrice.value = product.price;
    iStock.value = product.stock;

    editingId = id;

    formTitle.textContent = "Chỉnh sửa sản phẩm";
    btnSubmit.textContent = 'Lưu thay đổi';
    resetBtn.textContent = 'Hủy';

    iName.focus();
    iName.select();
}

function updateProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    let data = validate();
    if (!data) return;

    product.name = data.pName;
    product.price = data.pPrice;
    product.stock = data.pStock;

    resetForm();

    editingId = null;
}

function handleDel(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    delId = id;
    modal.style.display = 'block';


}

function delProduct() {
    products = products.filter(p => delId !== p.id);
    saveToLocal();
    modal.style.display = 'none';
    renderList();
    if (editingId == delId) {
        resetForm();
    }
}

function closeModal() {
    modal.style.display = 'none';
    delId = null;
}

function updateBadge() {
    let total = products.length;
    totalBadge.textContent = `${total} sản phẩm`;
}

function searchProduct() {
    let keyWord = searchInput.value;
    tbody.innerHTML = '';

    let finds = products.filter(p => p.name.toLowerCase().includes(keyWord));

    finds.forEach((p, index) => {
        let row = renderProduct(p, index);
        tbody.appendChild(row);
    })
}

function sortByName() {
    let sortProduct = [...products];
    tbody.innerHTML = '';
    if (sortSelect.value == 'name_asc') {
        sortProduct.sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortSelect.value == 'name_desc') {
        sortProduct.sort((a, b) => b.name.localeCompare(a.name));
    }
    if (sortSelect.value == 'price_asc') {
        sortProduct.sort((a, b) => a.price - b.price);
    }
    if (sortSelect.value == 'price_asc') {
        sortProduct.sort((a, b) => b.price - a.price);
    }
    sortProduct.forEach((p, index) => {
        let row = renderProduct(p, index);
        tbody.appendChild(row);
    });

}

renderList();
updateBadge();
searchInput.addEventListener('input', searchProduct);
sortSelect.addEventListener('change', sortByName);