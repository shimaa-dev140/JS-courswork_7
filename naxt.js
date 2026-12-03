const products = [
  {
    id: 1,
    title: "iPhone 15 Pro Max",
    brand: "Apple",
    price: 65000,
    category: "Smartphones",
    description: "Apple iPhone 15 Pro Max with 256GB storage and A17 Pro chip.",
    image: "images (1).jpg",
    rating: 4.9,
    stock: 10
  },
  {
    id: 2,
    title: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    price: 58000,
    category: "Smartphones",
    description: "Samsung Galaxy S24 Ultra with 256GB storage and powerful camera.",
    image: "images.jpg",
    rating: 4.8,
    stock: 15
  },
  {
    id: 3,
    title: "Xiaomi Redmi Note 13 Pro",
    brand: "Xiaomi",
    price: 14000,
    category: "Smartphones",
    description: "Xiaomi Redmi Note 13 Pro with 200MP camera and 256GB storage.",
    image: "images (2).jpg",
    rating: 4.5,
    stock: 20
  },
  {
    id: 4,
    title: "OPPO Reno 11",
    brand: "OPPO",
    price: 18000,
    category: "Smartphones",
    description: "OPPO Reno 11 with excellent portrait camera and stylish design.",
    image: "images (3).jpg",
    rating: 4.6,
    stock: 12
  },
  {
    id: 5,
    title: "Realme 12 Pro Plus",
    brand: "Realme",
    price: 22000,
    category: "Smartphones",
    description: "Realme 12 Pro Plus with 5G support and 512GB storage.",
    image: "images (4).jpg",
    rating: 4.7,
    stock: 8
  }
];

const productDetalis=document.querySelector("#product-detalis");
const params = new URLSearchParams(window.location.search);

const productId = Number(params.get("id"));
const product = products.find((item) => item.id === productId);


if(product){
    productDetalis.innerHTML+=`
    <div class="product-card bg-white rounded-2xl shadow-lg p-4 hover:-translate-y-2 transition duration-300">

    <div class=" bg-gray-100 h-60 rounded-xl overflow-hidden">
      <img
        src="${product.image}"
        alt="phone"
        class="w-full h-full object-contain"
      >
    </div>

    <div class="text-center pt-5">

      <span class="text-gray-500 text-sm">${product.brand}</span>

      <h2 class="text-xl font-bold mt-2">
        ${product.title}
      </h2>
      <p class=" text-gray-400 pt-3 "> ${product.description} </p>
      <div class="flex items-center justify-center gap-2 mt-3">
        <i class="fa-solid fa-star text-yellow-400"></i>
        <span class="text-gray-600">${product.rating}</span>
      </div>

      
      <h3 class="text-2xl font-bold text-blue-700 mt-4">
        ${ product.price}
      </h3>

     
      <div class="flex items-center justify-center gap-2 mt-3 text-green-600">
        <i class="fa-solid fa-circle-check"></i>
        <span>In Stock (${ product.stock})</span>
      </div>

   <div class="mt-5 bg-gray-600 hover:bg-gray-700 text-white rounded-xl transition text-center">
  <a href="index.html" class="block w-full py-3">
    Back
  </a>
</div>

    </div>
  </div>`
}
 else  {
    productDetalis.innerHTML = "<h2>Product not found</h2>";
}

