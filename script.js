
const gallery = document.getElementById("gallery");
const search = document.getElementById("search");
const upload = document.getElementById("upload");

let pins = [
  {
    title: "Beautiful Nature",
    category: "Nature",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600"
  },
  {
    title: "Modern Architecture",
    category: "Architecture",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=600"
  },
  {
    title: "Fashion Inspiration",
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
  },
  {
    title: "Delicious Food",
    category: "Food",
    image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600"
  },
  {
    title: "Mountain View",
    category: "Nature",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600"
  },
  {
    title: "Interior Design",
    category: "Architecture",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"
  },
  {
    title: "Street Style",
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600"
  },
  {
    title: "Fresh Breakfast",
    category: "Food",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600"
  }
];

let saved = new Set();
let liked = new Set();
let activeCategory = "All";

function renderPins() {
  gallery.innerHTML = "";

  const query = search.value.toLowerCase();

  const filtered = pins.filter(pin => {
    const matchesSearch =
      pin.title.toLowerCase().includes(query) ||
      pin.category.toLowerCase().includes(query);

    const matchesCategory =
      activeCategory === "All" ||
      pin.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  filtered.forEach(pin => {
    const index = pins.indexOf(pin);

    const card = document.createElement("div");
    card.className = "pin";

    const img = document.createElement("img");
    img.src = pin.image;
    img.alt = pin.title;
    img.loading = "lazy";

    img.onclick = () => openModal(pin.image);

    const info = document.createElement("div");
    info.className = "pin-info";

    const heading = document.createElement("h3");
    heading.textContent = pin.title;

    const actions = document.createElement("div");
    actions.className = "pin-actions";

    const like = document.createElement("button");
    like.className = liked.has(index) ? "liked" : "";
    like.textContent = liked.has(index) ? "♥ Liked" : "♡ Like";

    like.onclick = () => {
      liked.has(index) ? liked.delete(index) : liked.add(index);
      renderPins();
    };

    const save = document.createElement("button");
    save.className = "save";
    save.textContent = saved.has(index) ? "Saved ✓" : "Save";

    save.onclick = () => {
      saved.has(index) ? saved.delete(index) : saved.add(index);
      renderPins();
    };

    actions.append(like, save);
    info.append(heading, actions);
    card.append(img, info);
    gallery.appendChild(card);
  });

  if (!filtered.length) {
    gallery.textContent = "No images found!";
  }
}

search.addEventListener("input", renderPins);

document.querySelectorAll(".cat").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".cat.active")?.classList.remove("active");
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderPins();
  });
});

// Upload image
upload.addEventListener("change", event => {
  const file = event.target.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select an image!");
    return;
  }

  const imageURL = URL.createObjectURL(file);

  pins.unshift({
    title: file.name,
    category: "Nature",
    image: imageURL
  });

  activeCategory = "All";
  document.querySelector(".cat.active")?.classList.remove("active");
  document.querySelector('[data-category="All"]').classList.add("active");

  renderPins();
  upload.value = "";
});

// Image popup
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");

function openModal(image) {
  modalImg.src = image;
  modal.style.display = "flex";
}

document.querySelector(".close").onclick = () => {
  modal.style.display = "none";
};

modal.onclick = event => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
};

renderPins();
