const produktet = {
fjolla: {
category: "DHOMA E NDENJES",
title: 'Garniturë "Bubble"',
desc: "Stil modern, stof krem dhe rehati maksimale për ambientin tuaj familjar.",
oldPrice: "1,090.00 €",
price: "890.00 €",
discount: "-18%",
images: ["../Img/bubble.jpeg", "../Img/IMG_4041.png", "../Img/IMG_4039.png", "../Img/IMG_4042.jpeg" ]
},
aurora: {
category: "DHOMA E GJUMIT",
title: 'Dhoma "bubble"',
desc: "Dizajn minimalist me hapësirë të bollshme.",
oldPrice: "765.00 €",
price: "650.00 €",
discount: "-15%",
images: ["../Img/bubble.jpeg", "../Img/IMG_4041.png", "../Img/IMG_4039.png", "../Img/IMG_4042.jpeg"]
},
natura: {
category: "KUZHINA",
title: 'Tavolinë "Natura"',
desc: "Dru lisi dhe gjashtë karrige elegante.",
oldPrice: "600.00 €",
price: "540.00 €",
discount: "-10%",
images: ["../Img/foto6.png", "../Img/foto4.png"]
},
royal: {
category: "DHOMA E NDENJES",
title: 'Garniturë "Royal"',
desc: "Elegancë dhe komoditet për familjen tuaj.",
oldPrice: "950.00 €",
price: "836.00 €",
discount: "-12%",
images: ["../Img/foto4.png", "../Img/foto6.png"]
},
elegance: {
category: "DHOMA E GJUMIT",
title: 'Dhoma "Elegance"',
desc: "Ngjyra të ngrohta dhe dizajn bashkëkohor.",
oldPrice: "",
price: "720.00 €",
discount: "",
images: ["../Img/foto5.png", "../Img/foto4.png"]
},
"natura-plus": {
category: "KUZHINA",
title: 'Set "Natura Plus"',
desc: "Kombinim i drurit natyral me dizajn modern.",
oldPrice: "700.00 €",
price: "630.00 €",
discount: "-10%",
images: ["../Img/foto6.png", "../Img/foto5.png"]
}
};

const params = new URLSearchParams(window.location.search);
const prodId = params.get("id") || "aurora";
const item = produktet[prodId] || produktet.aurora;

document.getElementById("prodCategory").textContent = item.category;
document.getElementById("prodTitle").textContent = item.title;
document.getElementById("prodDesc").textContent = item.desc;
document.getElementById("prodOldPrice").textContent = item.oldPrice;
document.getElementById("prodPrice").textContent = item.price;

const badge = document.getElementById("prodDiscount");
if (item.discount) {
badge.textContent = item.discount;
badge.style.display = "inline-block";
} else {
badge.style.display = "none";
}

let currentIndex = 0;
const sliderImg = document.getElementById("sliderImg");
const thumbsWrap = document.getElementById("sliderThumbs");

function renderThumbs() {
thumbsWrap.innerHTML = "";
item.images.forEach((src, idx) => {
const img = document.createElement("img");
img.src = src;
img.alt = item.title;
img.className = idx === currentIndex ? "thumb-img active" : "thumb-img";
img.addEventListener("click", () => {
currentIndex = idx;
updateSlider();
});
thumbsWrap.appendChild(img);
});
}

function updateSlider() {
sliderImg.src = item.images[currentIndex];
sliderImg.alt = item.title;
renderThumbs();
}

document.getElementById("prevBtn").addEventListener("click", () => {
currentIndex = (currentIndex - 1 + item.images.length) % item.images.length;
updateSlider();
});

document.getElementById("nextBtn").addEventListener("click", () => {
currentIndex = (currentIndex + 1) % item.images.length;
updateSlider();
});

updateSlider();