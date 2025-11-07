const products = [
  {
    name: "Matcha Latte",
    price: 22000,
    image: "https://hrh02x03.github.io/chotto-matte/images/matcha-latte.jpg",
    options: ["Có đường", "Không đường"]
  },
  {
    name: "Matcha Sữa Hạt",
    price: 23000,
    image: "https://hrh02x03.github.io/chotto-matte/images/matcha-sua-hat.jpg",
    options: ["Hạnh nhân", "Óc chó"]
  },
  {
    name: "Matcha Yến Mạch Mật Ong",
    price: 23000,
    image: "https://hrh02x03.github.io/chotto-matte/images/matcha-yen-mach.jpg",
    options: ["Có đường", "Không đường"]
  },
  {
    name: "Bánh Tráng Trộn",
    price: 20000,
    image: "https://hrh02x03.github.io/chotto-matte/images/banh-trang-tron.jpg",
    options: ["Ít cay", "Cay"]
  },
  {
    name: "Xoài Lắc Chua Cay",
    price: 20000,
    image: "https://hrh02x03.github.io/chotto-matte/images/xoai-lac.jpg",
    options: ["Ít đường", "Không đường"]
  },
  {
    name: "Combo Đặc Biệt",
    price: 60000,
    image: "https://hrh02x03.github.io/chotto-matte/images/combo-dac-biet.jpg",
    options: ["Không đổi món"]
  }
];

const productList = document.querySelector(".product-list");

products.forEach(product => {
  const div = document.createElement("div");
  div.className = "product";
  div.innerHTML = `
    <img src="${product.image}" alt="${product.name}" />
    <h3>${product.name}</h3>
    <p>Giá: ${product.price.toLocaleString()}đ</p>
    <label>Chọn loại:</label>
    <select>
      ${product.options.map(opt => `<option>${opt}</option>`).join("")}
    </select>
    <label>Thêm topping (+3.000đ):</label>
    <select>
      <option>Không thêm</option>
      <option>Hạt chia</option>
      <option>Yến mạch</option>
    </select>
    <button>Đặt món</button>
  `;
  productList.appendChild(div);
});