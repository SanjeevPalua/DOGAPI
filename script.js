const body = document.body;
const searchButton = document.getElementById("searchButton");
const searchInput = document.getElementById("searchInput");
const dogContainer = document.getElementById("dogContainer");
const API_URL = "https://dog.ceo/api/breed/{breedName}/images/random";



searchButton.addEventListener("click", () => {
  console.log("Search button clicked");
  display();
});

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    console.log("Enter key pressed");
    display();
  }
});

async function display() {
   const breedName = searchInput.value.toLowerCase().trim();
  
  if (!breedName) {
    dogContainer.innerHTML = '<h2>Please enter a breed name</h2>';
    return;
  }
  
  const finalURL = API_URL.replace("{breedName}", breedName);
  
  dogContainer.innerHTML = '<h1>Loading...</h1>';

  console.log(finalURL);
  
  await getDogData(finalURL);
  
}

async function getDogData(finalURL) {
  try {
    const response = await fetch(finalURL)
    const data = await response.json()

    if (!response){
      throw new Error ("Breed Not Found")
    }

    dogContainer.innerHTML = `
       <h2>Here is your dog 🐶</h2>
      <img src="${data.message}" alt="Dog Image" width="400">
    `;
    
    
  }
  catch(error){
    console.log(error)
  }
}

const exampleButtons = document.querySelectorAll(".example");

exampleButtons.forEach(button => {
  button.addEventListener("click", () => {
    searchInput.value = button.textContent;
    display(); // reuse your existing function
  });
});
