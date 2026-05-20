// Characters list
const characters = ["Garfield", "Odie", "Nermal", "Pooky", "Jon"];

// Get references to the select box and image element
const selectBox = document.getElementById("characterSelect");
const characterImage = document.getElementById("characterImage");

// Fill the selection box with options
characters.forEach(name => {
  const option = document.createElement("option");
  option.value = name;
  option.textContent = name;
  selectBox.appendChild(option);
});

// Set the initial image to the first character
characterImage.src = `images/${characters[0]}.png`;
characterImage.alt = characters[0];

// Change image when selection changes
selectBox.addEventListener("change", function () {
  const selected = this.value;
  characterImage.src = `images/${selected}.png`;
  characterImage.alt = selected;
});