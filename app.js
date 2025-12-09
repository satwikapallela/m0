/* ---------- FIREBASE CONFIG ---------- */
const firebaseConfig = {
  apiKey: "AIzaSyCgH5goXMnflpqR3eSR8d8DY2qbIDXt_kY",
  authDomain: "cruddatabase-c6ba0.firebaseapp.com",
  projectId: "cruddatabase-c6ba0",
  storageBucket: "cruddatabase-c6ba0.firebasestorage.app",
  messagingSenderId: "126717326362",
  appId: "1:126717326362:web:58f7dd975f0f844c220da3",
  measurementId: "G-K4ELD83N54"
};

/* ---------- INITIALIZE FIREBASE ---------- */
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

/* ---------- DOM ELEMENTS ---------- */
const booksContainer = document.getElementById("booksContainer");
const bookForm = document.getElementById("bookForm");

// Add book to Firestore
bookForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const newBook = {
    title: document.getElementById("title").value,
    author: document.getElementById("author").value,
    price: Number(document.getElementById("price").value),
    coverImageURL: document.getElementById("imageURL").value
  };

  await db.collection("books").add(newBook);

  bookForm.reset();
});

// Realtime listener
db.collection("books").onSnapshot((snapshot) => {
  booksContainer.innerHTML = "";
  snapshot.forEach((doc) => {
    const book = doc.data();
    const card = document.createElement("div");
    card.className = "book-card";

    card.innerHTML = `
      <img src="${book.coverImageURL}" alt="Book Image">
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Price:</strong> ₹${book.price}</p>

      <button class="action-btn update-btn" onclick="updateAuthor('${doc.id}', '${book.author}')">Update Author</button>
      <button class="action-btn delete-btn" onclick="deleteBook('${doc.id}')">Delete</button>
      <button class="action-btn view-btn" onclick="viewDetails('${book.title}', '${book.author}', ${book.price}, '${book.coverImageURL}')">View</button>
    `;

    booksContainer.appendChild(card);
  });
});

// Update Author
function updateAuthor(id, oldAuthor) {
  const newAuthor = prompt("Enter new author name:", oldAuthor);
  if (newAuthor) {
    db.collection("books").doc(id).update({ author: newAuthor });
  }
}

// Delete Book
function deleteBook(id) {
  db.collection("books").doc(id).delete();
}

// View Details Popup
function viewDetails(title, author, price, img) {
  alert(
    `📖 Title: ${title}\n✍️ Author: ${author}\n💰 Price: ₹${price}\n🖼 Image URL: ${img}`
  );
}
