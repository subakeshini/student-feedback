const form = document.getElementById('feedbackForm');
const starContainer = document.getElementById('starRating');
const ratingValue = document.getElementById('ratingValue');
const emailInput = document.getElementById('emailInput');
const emailError = document.getElementById('emailError');
const ratingError = document.getElementById('ratingError');
const commentBox = document.getElementById('commentBox');
const commentError = document.getElementById('commentError');
const charCount = document.getElementById('charCount');
const feedbackList = document.getElementById('feedbackList');

let selectedRating = 0;

// ⭐ Generate stars
for (let i = 1; i <= 5; i++) {
  const star = document.createElement('span');
  star.classList.add('star');
  star.innerHTML = '★';
  star.dataset.value = i;
  starContainer.appendChild(star);
}

// 🎯 Star Events (mouseover, click)
starContainer.addEventListener('mouseover', (e) => {
  if (e.target.classList.contains('star')) {
    const val = +e.target.dataset.value;
    updateStars(val);
  }
});

starContainer.addEventListener('mouseout', () => {
  updateStars(selectedRating);
});

starContainer.addEventListener('click', (e) => {
  if (e.target.classList.contains('star')) {
    selectedRating = +e.target.dataset.value;
    ratingValue.value = selectedRating;
    updateStars(selectedRating);
  }
});

function updateStars(val) {
  document.querySelectorAll('.star').forEach(star => {
    star.classList.remove('hover', 'selected');
    if (+star.dataset.value <= val) {
      star.classList.add(selectedRating ? 'selected' : 'hover');
    }
  });
}

// 📧 Email validation
emailInput.addEventListener('blur', () => {
  const email = emailInput.value;
  if (!email.includes('@')) {
    emailError.textContent = 'Invalid email';
  } else {
    emailError.textContent = '';
  }
});

// 📝 Comment box: character count
commentBox.addEventListener('keyup', () => {
  const len = commentBox.value.length;
  charCount.textContent = `${len}/20`;
  if (len < 20) {
    commentError.textContent = 'Minimum 20 characters required';
  } else {
    commentError.textContent = '';
  }
});

// ✅ Submit handler
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const course = form.course.value;
  const comment = form.comment.value.trim();
  const rating = selectedRating;

  let valid = true;

  if (!name) valid = false;
  if (!email.includes('@')) {
    emailError.textContent = 'Invalid email';
    valid = false;
  }
  if (rating === 0) {
    ratingError.textContent = 'Please select a rating';
    valid = false;
  } else {
    ratingError.textContent = '';
  }
  if (comment.length < 20) {
    commentError.textContent = 'Minimum 20 characters required';
    valid = false;
  }

  if (!valid) return;

  const feedback = {
    id: Date.now(),
    name,
    email,
    course,
    rating,
    comment
  };

  saveFeedback(feedback);
  form.reset();
  selectedRating = 0;
  ratingValue.value = 0;
  updateStars(0);
  charCount.textContent = '0/20';
});

// 🧠 Store & Load feedback in localStorage
function saveFeedback(entry) {
  const data = JSON.parse(localStorage.getItem('feedbackList') || '[]');
  data.push(entry);
  localStorage.setItem('feedbackList', JSON.stringify(data));
  renderFeedback();
}

function renderFeedback() {
  const data = JSON.parse(localStorage.getItem('feedbackList') || '[]');
  feedbackList.innerHTML = '';
  data.forEach(item => {
    const div = document.createElement('div');
    div.className = 'feedback-entry';
    div.dataset.id = item.id;
    div.innerHTML = `
      <strong>${item.name}</strong> (${item.email})<br>
      Course: ${item.course}<br>
      Rating: ${'★'.repeat(item.rating)}<br>
      ${item.comment}
      <span class="delete-btn" data-id="${item.id}">✖</span>
    `;
    feedbackList.appendChild(div);
  });
}
renderFeedback();

// 🗑 Delete feedback (event delegation)
feedbackList.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const id = e.target.dataset.id;
    let data = JSON.parse(localStorage.getItem('feedbackList') || '[]');
    data = data.filter(item => item.id != id);
    localStorage.setItem('feedbackList', JSON.stringify(data));
    renderFeedback();
  }
});
