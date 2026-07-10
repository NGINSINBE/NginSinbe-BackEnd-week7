import { DataTypes } from "sequelize";
import sequelize from "./db/database.js";


// Step 1: Define models
const Author = sequelize.define('Author', {
  name: DataTypes.STRING,
  birthYear: DataTypes.INTEGER,
});

const Book = sequelize.define('Book', {
  title: DataTypes.STRING,
  publicationYear: DataTypes.INTEGER,
  pages: DataTypes.INTEGER
});

// Step 2: Define associations
Author.hasMany(Book);
Book.belongsTo(Author);


async function run() {
  await sequelize.sync({ force: true });

  const author = await Author.create({ name: 'Chim Samnang' });

  // q2
  const author1 = await Author.create({ name: 'Ronan', birthYear: 1990 });
  const author2 = await Author.create({ name: 'Kim Ang', birthYear: 1995 });
  const author3 = await Author.create({ name: 'Hok Tim', birthYear: 2015 });

  // Create a book from the author instance
  await author1.createBook({ title: 'Peter', publicationYear: 2010, pages: 1000 });
  await author1.createBook({ title: 'Immortal', publicationYear: 2010, pages: 2250 });

  await author2.createBook({ title: 'Sleep', publicationYear: 2010, pages: 1000 });
  await author2.createBook({ title: 'Boring', publicationYear: 2010, pages: 2250 });

  // Get all books written by this author
  console.log(`\nBooks by ${author1.name}`);
  const bookOfAuthor1 = await author1.getBooks();
  bookOfAuthor1.forEach((book, i) => console.log(`${i + 1}. ${book.title}`));

  // Create another book separately
  const newBook1 = await Book.create({ title: 'Spider Man', publicationYear: 2025, pages: 349 });
  const newBook2 = await Book.create({ title: 'Three worlds', publicationYear: 2022, pages: 500 });

  // Link the second book to the same author
  await newBook1.setAuthor(author3);
  await newBook2.setAuthor(author3);

  // Create a new book for an existing author using .createBook()
  const newBook = await author1.createBook({ title: 'The Third Tale', publicationYear: 2024, pages: 300 });
  console.log(`\nCreated new book "${newBook.title}" for ${author1.name}`);

  // Display all books again
  console.log(`\ Updated Books by ${author1.name}`);
  const updateBookOfAuthor1 = await author1.getBooks();
  updateBookOfAuthor1.forEach((book, i) => console.log(`${i + 1}. ${book.title}`));

  // Fetch all authors and for each author display their books
  console.log(`\ All Authors and Their Books`);
  const authorsWithBooks = await Author.findAll({
    include: Book
  });

  authorsWithBooks.forEach(author => {
    console.log(`\n${author.name} (Born: ${author.birthYear ?? 'N/A'})`);
    if (author.Books.length === 0) {
      console.log('  No books found.');
    } else {
      author.Books.forEach((book, i) => console.log(`  ${i + 1}. ${book.title}`));
    }
  });

  await sequelize.close(); // not strictly required, but it's good practice for short-lived scripts
}

run();