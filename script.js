let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");

let dataPro = localStorage.products ? JSON.parse(localStorage.products) : [];
let mood = "create";
let tmp;

// حساب الإجمالي
function getTotal() {
  if (price.value !== "") {
    let result =
      +price.value +
      (+taxes.value || 0) +
      (+ads.value || 0) -
      (+discount.value || 0);
    total.innerHTML = result;
    total.style.background = "#040";
  } else {
    total.innerHTML = "0";
    total.style.background = "#111";
  }
}

// إضافة منتج
submit.onclick = function () {
  let newPro = {
    title: title.value.trim().toLowerCase(),
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    total: total.innerHTML,
    count: count.value,
    category: category.value.trim().toLowerCase(),
  };

  if (title.value && price.value && category.value && newPro.count <= 200) {
    if (mood === "create") {
      if (newPro.count > 1) {
        for (let i = 0; i < newPro.count; i++) {
          dataPro.push({ ...newPro });
        }
      } else {
        dataPro.push(newPro);
      }
    } else {
      dataPro[tmp] = newPro;
      mood = "create";
      submit.innerHTML = "Add Product";
      count.style.display = "block";
    }

    clearData();
    localStorage.setItem("products", JSON.stringify(dataPro));
    showData();
  }
};

function clearData() {
  title.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  discount.value = "";
  total.innerHTML = "0";
  count.value = "1";
  category.value = "";
  total.style.background = "#111";
}

// عرض البيانات
function showData() {
  let table = "";
  for (let i = 0; i < dataPro.length; i++) {
    table += `
    <tr>
      <td>${i + 1}</td>
      <td>${dataPro[i].title}</td>
      <td>${dataPro[i].price}</td>
      <td>${dataPro[i].taxes}</td>
      <td>${dataPro[i].ads}</td>
      <td>${dataPro[i].discount}</td>
      <td>${dataPro[i].total}</td>
      <td>${dataPro[i].category}</td>
      <td><button onclick="updateData(${i})">Update</button></td>
      <td><button onclick="deleteData(${i})">Delete</button></td>
    </tr>`;
  }

  document.getElementById("tbody").innerHTML = table;
  let btnDelete = document.getElementById("deleteAll");
  if (dataPro.length > 0) {
    btnDelete.innerHTML = `<button onclick="deleteAll()">Delete All (${dataPro.length})</button>`;
  } else {
    btnDelete.innerHTML = "";
  }
}
showData();

// حذف منتج
function deleteData(i) {
  dataPro.splice(i, 1);
  localStorage.setItem("products", JSON.stringify(dataPro));
  showData();
}

// حذف الكل
function deleteAll() {
  localStorage.clear();
  dataPro = [];
  showData();
}

// تحديث منتج
function updateData(i) {
  title.value = dataPro[i].title;
  price.value = dataPro[i].price;
  taxes.value = dataPro[i].taxes;
  ads.value = dataPro[i].ads;
  discount.value = dataPro[i].discount;
  category.value = dataPro[i].category;
  getTotal();
  count.style.display = "none";
  submit.innerHTML = "Update";
  mood = "update";
  tmp = i;
  scroll({ top: 0, behavior: "smooth" });
}

// 🔍 البحث حسب العنوان أو الفئة
// 🔍 البحث حسب العنوان أو الفئة أو السعر
function searchData(value) {
  let table = "";
  value = value.toLowerCase();

  for (let i = 0; i < dataPro.length; i++) {
    if (
      dataPro[i].title.toLowerCase().includes(value) ||
      dataPro[i].category.toLowerCase().includes(value) ||
      dataPro[i].price.toString().includes(value)
    ) {
      table += `
      <tr>
        <td>${i + 1}</td>
        <td>${dataPro[i].title}</td>
        <td>${dataPro[i].price}</td>
        <td>${dataPro[i].taxes}</td>
        <td>${dataPro[i].ads}</td>
        <td>${dataPro[i].discount}</td>
        <td>${dataPro[i].total}</td>
        <td>${dataPro[i].category}</td>
        <td><button onclick="updateData(${i})">Update</button></td>
        <td><button onclick="deleteData(${i})">Delete</button></td>
      </tr>`;
    }
  }

  document.getElementById("tbody").innerHTML = table;
}
// 🌙 تبديل الوضع الداكن والفاتح + حركة
function toggleMode() {
  const body = document.body;
  const icon = document.getElementById("modeIcon");

  // شغل حركة الدوران
  icon.classList.add("rotate");

  // بعد ما تخلص الحركة، شيل الكلاس
  setTimeout(() => icon.classList.remove("rotate"), 600);

  // تبديل اللون والوضع
  body.classList.toggle("dark");

  // حفظ الوضع الحالي في localStorage
  if (body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    icon.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "light");
    icon.textContent = "🌙";
  }
}

// ✅ استرجاع الوضع المحفوظ عند تحميل الصفحة
window.onload = function () {
  const savedTheme = localStorage.getItem("theme");
  const icon = document.getElementById("modeIcon");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    icon.textContent = "☀️";
  } else {
    document.body.classList.remove("dark");
    icon.textContent = "🌙";
  }
};
