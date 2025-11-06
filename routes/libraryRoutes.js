const express = require('express');
const router = express.Router();
const { Book, Borrower, Loan } = require('../models');

// Seed data
router.post('/seed', async (req, res) => {
  try {
    await Book.deleteMany({});
    await Borrower.deleteMany({});
    await Loan.deleteMany({});

    const booksData = [
      { "_id": "Book1", "title": "The Alchemist", "author": "Paulo Coelho", "genre": "Fiction", "publishedYear": 1988 },
      { "_id": "Book2", "title": "Clean Code", "author": "Robert C. Martin", "genre": "Programming", "publishedYear": 2008 },
      { "_id": "Book3", "title": "1984", "author": "George Orwell", "genre": "Dystopian", "publishedYear": 1949 },
      { "_id": "Book4", "title": "Atomic Habits", "author": "James Clear", "genre": "Self-help", "publishedYear": 2018 },
      { "_id": "Book5", "title": "The Pragmatic Programmer", "author": "Andy Hunt", "genre": "Programming", "publishedYear": 1999 }
    ];

    const borrowersData = [
      { "_id": "User1", "name": "Alice", "email": "alice@example.com", "membershipDate": new Date("2023-01-15") },
      { "_id": "User2", "name": "Bob", "email": "bob@example.com", "membershipDate": new Date("2023-02-10") },
      { "_id": "User3", "name": "Charlie", "email": "charlie@example.com", "membershipDate": new Date("2023-03-05") },
      { "_id": "User4", "name": "David", "email": "david@example.com", "membershipDate": new Date("2023-04-12") }
    ];

    const loansData = [
      { "_id": "Loan1", "bookId": "Book1", "borrowerId": "User1", "loanDate": new Date("2023-05-01"), "returnDate": new Date("2023-05-15"), "status": "Returned" },
      { "_id": "Loan2", "bookId": "Book2", "borrowerId": "User1", "loanDate": new Date("2023-05-20"), "returnDate": null, "status": "Borrowed" },
      { "_id": "Loan3", "bookId": "Book3", "borrowerId": "User2", "loanDate": new Date("2023-04-10"), "returnDate": new Date("2023-04-25"), "status": "Returned" },
      { "_id": "Loan4", "bookId": "Book2", "borrowerId": "User3", "loanDate": new Date("2023-05-05"), "returnDate": null, "status": "Borrowed" },
      { "_id": "Loan5", "bookId": "Book4", "borrowerId": "User1", "loanDate": new Date("2023-03-01"), "returnDate": new Date("2023-03-10"), "status": "Returned" },
      { "_id": "Loan6", "bookId": "Book1", "borrowerId": "User4", "loanDate": new Date("2023-05-01"), "returnDate": new Date("2023-05-15"), "status": "Returned" },
      { "_id": "Loan7", "bookId": "Book5", "borrowerId": "User3", "loanDate": new Date("2023-06-01"), "returnDate": null, "status": "Borrowed" },
      { "_id": "Loan8", "bookId": "Book2", "borrowerId": "User1", "loanDate": new Date("2023-06-15"), "returnDate": null, "status": "Borrowed" },
      { "_id": "Loan9", "bookId": "Book2", "borrowerId": "User1", "loanDate": new Date("2023-07-01"), "returnDate": null, "status": "Borrowed" }
    ];

    await Book.insertMany(booksData);
    await Borrower.insertMany(borrowersData);
    await Loan.insertMany(loansData);

    res.json({ 
      message: 'Library data inserted successfully',
      books: booksData.length,
      borrowers: borrowersData.length,
      loans: loansData.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Task 1: List of books borrowed by each borrower
router.get('/books-by-borrower', async (req, res) => {
  try {
    const result = await Loan.aggregate([
      {
        $lookup: {
          from: "borrowers",
          localField: "borrowerId",
          foreignField: "_id",
          as: "borrower"
        }
      },
      { $unwind: "$borrower" },
      {
        $lookup: {
          from: "books",
          localField: "bookId",
          foreignField: "_id",
          as: "book"
        }
      },
      { $unwind: "$book" },
      {
        $group: {
          _id: "$borrowerId",
          borrowerName: { $first: "$borrower.name" },
          borrowerEmail: { $first: "$borrower.email" },
          books: {
            $push: {
              bookId: "$bookId",
              title: "$book.title",
              author: "$book.author",
              genre: "$book.genre",
              loanDate: "$loanDate",
              returnDate: "$returnDate",
              status: "$status"
            }
          },
          totalBooksCount: { $sum: 1 }
        }
      },
      { $sort: { totalBooksCount: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Task 2: Top 3 most borrowed books
router.get('/top-borrowed-books', async (req, res) => {
  try {
    const result = await Loan.aggregate([
      {
        $group: {
          _id: "$bookId",
          borrowCount: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: "books",
          localField: "_id",
          foreignField: "_id",
          as: "book"
        }
      },
      { $unwind: "$book" },
      {
        $project: {
          bookId: "$_id",
          title: "$book.title",
          author: "$book.author",
          genre: "$book.genre",
          borrowCount: 1
        }
      },
      { $sort: { borrowCount: -1 } },
      { $limit: 3 }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Task 3: Borrower's loan history with book details (borrowerId = User1)
router.get('/user1-history', async (req, res) => {
  try {
    const result = await Loan.aggregate([
      {
        $match: { borrowerId: "User1" }
      },
      {
        $lookup: {
          from: "books",
          localField: "bookId",
          foreignField: "_id",
          as: "book"
        }
      },
      { $unwind: "$book" },
      {
        $lookup: {
          from: "borrowers",
          localField: "borrowerId",
          foreignField: "_id",
          as: "borrower"
        }
      },
      { $unwind: "$borrower" },
      {
        $project: {
          loanId: "$_id",
          borrowerName: "$borrower.name",
          bookTitle: "$book.title",
          author: "$book.author",
          genre: "$book.genre",
          loanDate: 1,
          returnDate: 1,
          status: 1
        }
      },
      { $sort: { loanDate: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Task 4: Borrowers who have borrowed more than 2 books
router.get('/frequent-borrowers', async (req, res) => {
  try {
    const result = await Loan.aggregate([
      {
        $group: {
          _id: "$borrowerId",
          borrowCount: { $sum: 1 }
        }
      },
      {
        $match: { borrowCount: { $gt: 2 } }
      },
      {
        $lookup: {
          from: "borrowers",
          localField: "_id",
          foreignField: "_id",
          as: "borrower"
        }
      },
      { $unwind: "$borrower" },
      {
        $project: {
          borrowerId: "$_id",
          borrowerName: "$borrower.name",
          email: "$borrower.email",
          membershipDate: "$borrower.membershipDate",
          borrowCount: 1
        }
      },
      { $sort: { borrowCount: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Task 5: Full report of all loans (with borrower name and book title)
router.get('/full-loan-report', async (req, res) => {
  try {
    const result = await Loan.aggregate([
      {
        $lookup: {
          from: "borrowers",
          localField: "borrowerId",
          foreignField: "_id",
          as: "borrower"
        }
      },
      { $unwind: "$borrower" },
      {
        $lookup: {
          from: "books",
          localField: "bookId",
          foreignField: "_id",
          as: "book"
        }
      },
      { $unwind: "$book" },
      {
        $project: {
          loanId: "$_id",
          borrowerName: "$borrower.name",
          borrowerEmail: "$borrower.email",
          bookTitle: "$book.title",
          author: "$book.author",
          genre: "$book.genre",
          loanDate: 1,
          returnDate: 1,
          status: 1
        }
      },
      { $sort: { loanDate: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Task 6: Genre-wise count of borrowed books
router.get('/genre-wise-borrowing', async (req, res) => {
  try {
    const result = await Loan.aggregate([
      {
        $lookup: {
          from: "books",
          localField: "bookId",
          foreignField: "_id",
          as: "book"
        }
      },
      { $unwind: "$book" },
      {
        $group: {
          _id: "$book.genre",
          borrowCount: { $sum: 1 },
          uniqueBooks: { $addToSet: "$bookId" }
        }
      },
      {
        $project: {
          genre: "$_id",
          borrowCount: 1,
          uniqueBooksCount: { $size: "$uniqueBooks" }
        }
      },
      { $sort: { borrowCount: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Task 7: Current borrowed books (status = "Borrowed") with borrower and book title
router.get('/current-borrowed-books', async (req, res) => {
  try {
    const result = await Loan.aggregate([
      {
        $match: { status: "Borrowed" }
      },
      {
        $lookup: {
          from: "borrowers",
          localField: "borrowerId",
          foreignField: "_id",
          as: "borrower"
        }
      },
      { $unwind: "$borrower" },
      {
        $lookup: {
          from: "books",
          localField: "bookId",
          foreignField: "_id",
          as: "book"
        }
      },
      { $unwind: "$book" },
      {
        $project: {
          loanId: "$_id",
          borrowerName: "$borrower.name",
          bookTitle: "$book.title",
          author: "$book.author",
          genre: "$book.genre",
          loanDate: 1,
          daysBorrowed: {
            $dateDiff: {
              startDate: "$loanDate",
              endDate: new Date(),
              unit: "day"
            }
          }
        }
      },
      { $sort: { loanDate: 1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Task 8: Number of returned books per borrower
router.get('/returned-books-per-borrower', async (req, res) => {
  try {
    const result = await Loan.aggregate([
      {
        $match: { status: "Returned" }
      },
      {
        $group: {
          _id: "$borrowerId",
          returnedBooksCount: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: "borrowers",
          localField: "_id",
          foreignField: "_id",
          as: "borrower"
        }
      },
      { $unwind: "$borrower" },
      {
        $project: {
          borrowerId: "$_id",
          borrowerName: "$borrower.name",
          email: "$borrower.email",
          returnedBooksCount: 1
        }
      },
      { $sort: { returnedBooksCount: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Task 9: Borrowers who borrowed multiple genres
router.get('/multi-genre-borrowers', async (req, res) => {
  try {
    const result = await Loan.aggregate([
      {
        $lookup: {
          from: "books",
          localField: "bookId",
          foreignField: "_id",
          as: "book"
        }
      },
      { $unwind: "$book" },
      {
        $group: {
          _id: "$borrowerId",
          genres: { $addToSet: "$book.genre" },
          totalBooks: { $sum: 1 }
        }
      },
      {
        $match: {
          $expr: { $gt: [{ $size: "$genres" }, 1] }
        }
      },
      {
        $lookup: {
          from: "borrowers",
          localField: "_id",
          foreignField: "_id",
          as: "borrower"
        }
      },
      { $unwind: "$borrower" },
      {
        $project: {
          borrowerId: "$_id",
          borrowerName: "$borrower.name",
          email: "$borrower.email",
          genres: 1,
          genreCount: { $size: "$genres" },
          totalBooks: 1
        }
      },
      { $sort: { genreCount: -1, totalBooks: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Task 10: List borrowers with total borrow count and names
router.get('/borrowers-summary', async (req, res) => {
  try {
    const result = await Loan.aggregate([
      {
        $group: {
          _id: "$borrowerId",
          totalBorrowCount: { $sum: 1 },
          currentlyBorrowed: {
            $sum: { $cond: [{ $eq: ["$status", "Borrowed"] }, 1, 0] }
          },
          returned: {
            $sum: { $cond: [{ $eq: ["$status", "Returned"] }, 1, 0] }
          }
        }
      },
      {
        $lookup: {
          from: "borrowers",
          localField: "_id",
          foreignField: "_id",
          as: "borrower"
        }
      },
      { $unwind: "$borrower" },
      {
        $project: {
          borrowerId: "$_id",
          borrowerName: "$borrower.name",
          email: "$borrower.email",
          membershipDate: "$borrower.membershipDate",
          totalBorrowCount: 1,
          currentlyBorrowed: 1,
          returned: 1
        }
      },
      { $sort: { totalBorrowCount: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
