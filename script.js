const soundLaugh = new Audio('https://assets.mixkit.co/active_storage/sfx/424/424-preview.mp3');

const soundNormal = new Audio('https://assets.mixkit.co/active_storage/sfx/2293/2293-preview.mp3')


// 1) Personalize the name area and keep it in localStorage
const yourNameEl = document.getElementById('your-name');
const nameInput = document.getElementById('name-input');
const saveNameBtn = document.getElementById('save-name');

// Load saved name if it exists
const savedName = localStorage.getItem('zukunftstag_name');
if (savedName) {
  yourNameEl.textContent = savedName;
  nameInput.value = savedName;
}

saveNameBtn.addEventListener('click', () => {
  let name = nameInput.value.trim();
  
  let sound = soundNormal;
  if (name.match(/fritz/i)) {
    sound = soundLaugh;
  }
  sound.currentTime = 0; // Reset to beginning
  sound.play();
  
  if (name.length === 0) {
    name = '_________';
  } else {
    localStorage.setItem('zukunftstag_name', name);  
  }
  yourNameEl.textContent = name;
});



// 2) Favorites list: add new items
const favoritesList = document.getElementById('favorites-list');
const newFavoriteInput = document.getElementById('new-favorite');
const addFavoriteBtn = document.getElementById('add-favorite');

addFavoriteBtn.addEventListener('click', () => {
  const text = newFavoriteInput.value.trim();
  if (text.length === 0) return;
  const li = document.createElement('li');
  const removeButton = document.createElement('button')
  removeButton.classList.add('remove-btn')
  removeButton.textContent = 'Remove'
  removeButton.addEventListener('click', function() {
                // Remove the parent li element
                this.parentElement.remove();
            });
  li.textContent = text;
  li.appendChild(removeButton)
  favoritesList.appendChild(li);
  newFavoriteInput.value = '';
});

// Get all remove buttons
        const removeButtons = document.querySelectorAll('.remove-btn');
        
        // Add click event listener to each button
        removeButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove the parent li element
                this.parentElement.remove();
            });
        });

// 3) Surprise button
const surpriseBtn = document.getElementById('surprise-btn');
const surpriseOutput = document.getElementById('surprise-output');

const messages = [
  'You are awesome! 🚀',
  'Coding is like magic spells for computers ✨',
  'Debugging = detective work 🕵️‍♀️',
  'High five! 🙌',
  'Keep going, future dev! 💻'
];

surpriseBtn.addEventListener('click', () => {
  const index = Math.floor(Math.random() * messages.length);
  surpriseOutput.textContent = messages[index];
});

// 4) Image URL -> show image
const imageUrlInput = document.getElementById('image-url');
const showImageBtn = document.getElementById('show-image');
const imageContainer = document.getElementById('image-container');

showImageBtn.addEventListener('click', () => {
  const url = imageUrlInput.value.trim();
  if (!url) return;
  const img = new Image();
  img.src = url;
  img.alt = 'Favorite image';
  img.referrerPolicy = 'no-referrer';
  imageContainer.innerHTML = '';
  imageContainer.appendChild(img);
});