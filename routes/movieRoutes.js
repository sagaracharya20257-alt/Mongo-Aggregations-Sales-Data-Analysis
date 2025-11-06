const express = require('express');
const router = express.Router();
const { Movie, User, Booking } = require('../models');

// Seed data
router.post('/seed', async (req, res) => {
  try {
    await Movie.deleteMany({});
    await User.deleteMany({});
    await Booking.deleteMany({});

    const moviesData = [
      { "_id": "Movie1", "title": "Avengers: Endgame", "genre": "Action", "director": "Russo Brothers", "releaseYear": 2019, "duration": 181 },
      { "_id": "Movie2", "title": "The Dark Knight", "genre": "Action", "director": "Christopher Nolan", "releaseYear": 2008, "duration": 152 },
      { "_id": "Movie3", "title": "Inception", "genre": "Sci-Fi", "director": "Christopher Nolan", "releaseYear": 2010, "duration": 148 },
      { "_id": "Movie4", "title": "Joker", "genre": "Drama", "director": "Todd Phillips", "releaseYear": 2019, "duration": 122 },
      { "_id": "Movie5", "title": "Parasite", "genre": "Thriller", "director": "Bong Joon-ho", "releaseYear": 2019, "duration": 132 },
      { "_id": "Movie6", "title": "Titanic", "genre": "Romance", "director": "James Cameron", "releaseYear": 1997, "duration": 195 }
    ];

    const usersData = [
      { "_id": "User1", "name": "John Doe", "email": "john@example.com", "age": 28 },
      { "_id": "User2", "name": "Jane Smith", "email": "jane@example.com", "age": 34 },
      { "_id": "User3", "name": "Mike Johnson", "email": "mike@example.com", "age": 22 },
      { "_id": "User4", "name": "Sarah Wilson", "email": "sarah@example.com", "age": 45 },
      { "_id": "User5", "name": "Tom Brown", "email": "tom@example.com", "age": 31 }
    ];

    const bookingsData = [
      { "_id": "Booking1", "userId": "User1", "movieId": "Movie1", "bookingDate": new Date("2023-05-15"), "showTime": "19:00", "seats": 2, "totalPrice": 480 },
      { "_id": "Booking2", "userId": "User2", "movieId": "Movie2", "bookingDate": new Date("2023-05-16"), "showTime": "21:00", "seats": 1, "totalPrice": 250 },
      { "_id": "Booking3", "userId": "User1", "movieId": "Movie3", "bookingDate": new Date("2023-05-20"), "showTime": "18:30", "seats": 3, "totalPrice": 720 },
      { "_id": "Booking4", "userId": "User3", "movieId": "Movie1", "bookingDate": new Date("2023-05-22"), "showTime": "16:00", "seats": 1, "totalPrice": 240 },
      { "_id": "Booking5", "userId": "User4", "movieId": "Movie4", "bookingDate": new Date("2023-06-01"), "showTime": "20:00", "seats": 2, "totalPrice": 500 },
      { "_id": "Booking6", "userId": "User2", "movieId": "Movie5", "bookingDate": new Date("2023-06-05"), "showTime": "19:30", "seats": 1, "totalPrice": 280 },
      { "_id": "Booking7", "userId": "User5", "movieId": "Movie2", "bookingDate": new Date("2023-06-10"), "showTime": "17:00", "seats": 4, "totalPrice": 1000 },
      { "_id": "Booking8", "userId": "User1", "movieId": "Movie6", "bookingDate": new Date("2023-06-15"), "showTime": "21:30", "seats": 2, "totalPrice": 460 },
      { "_id": "Booking9", "userId": "User3", "movieId": "Movie3", "bookingDate": new Date("2023-06-20"), "showTime": "18:00", "seats": 1, "totalPrice": 240 },
      { "_id": "Booking10", "userId": "User4", "movieId": "Movie1", "bookingDate": new Date("2023-06-25"), "showTime": "15:30", "seats": 3, "totalPrice": 720 }
    ];

    await Movie.insertMany(moviesData);
    await User.insertMany(usersData);
    await Booking.insertMany(bookingsData);

    res.json({ 
      message: 'Movie booking data inserted successfully',
      movies: moviesData.length,
      users: usersData.length,
      bookings: bookingsData.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CRUD Routes for Movies
router.get('/movies', async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/movies/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ error: 'Movie not found' });
    }
    res.json(movie);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/movies', async (req, res) => {
  try {
    const movie = new Movie(req.body);
    await movie.save();
    res.status(201).json(movie);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/movies/:id', async (req, res) => {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!movie) {
      return res.status(404).json({ error: 'Movie not found' });
    }
    res.json(movie);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/movies/:id', async (req, res) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) {
      return res.status(404).json({ error: 'Movie not found' });
    }
    res.json({ message: 'Movie deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CRUD Routes for Users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/users', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CRUD Routes for Bookings
router.get('/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/bookings/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/bookings', async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json(booking);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/bookings/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.json(booking);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/bookings/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.json({ message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Aggregation Analytics Endpoints

// 1. Most popular movies (by number of bookings)
router.get('/analytics/popular-movies', async (req, res) => {
  try {
    const result = await Booking.aggregate([
      {
        $group: {
          _id: "$movieId",
          totalBookings: { $sum: 1 },
          totalSeats: { $sum: "$seats" },
          totalRevenue: { $sum: "$totalPrice" }
        }
      },
      {
        $lookup: {
          from: "movies",
          localField: "_id",
          foreignField: "_id",
          as: "movie"
        }
      },
      { $unwind: "$movie" },
      {
        $project: {
          movieId: "$_id",
          title: "$movie.title",
          genre: "$movie.genre",
          director: "$movie.director",
          releaseYear: "$movie.releaseYear",
          totalBookings: 1,
          totalSeats: 1,
          totalRevenue: 1,
          averageSeatsPerBooking: { $divide: ["$totalSeats", "$totalBookings"] },
          averageRevenuePerBooking: { $divide: ["$totalRevenue", "$totalBookings"] }
        }
      },
      { $sort: { totalBookings: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. User booking history with movie details
router.get('/analytics/user-booking-history', async (req, res) => {
  try {
    const result = await Booking.aggregate([
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },
      {
        $lookup: {
          from: "movies",
          localField: "movieId",
          foreignField: "_id",
          as: "movie"
        }
      },
      { $unwind: "$movie" },
      {
        $group: {
          _id: "$userId",
          userName: { $first: "$user.name" },
          userEmail: { $first: "$user.email" },
          userAge: { $first: "$user.age" },
          bookings: {
            $push: {
              bookingId: "$_id",
              movieTitle: "$movie.title",
              genre: "$movie.genre",
              director: "$movie.director",
              bookingDate: "$bookingDate",
              showTime: "$showTime",
              seats: "$seats",
              totalPrice: "$totalPrice"
            }
          },
          totalBookings: { $sum: 1 },
          totalSpent: { $sum: "$totalPrice" },
          totalSeats: { $sum: "$seats" }
        }
      },
      {
        $project: {
          userId: "$_id",
          userName: 1,
          userEmail: 1,
          userAge: 1,
          bookings: 1,
          totalBookings: 1,
          totalSpent: 1,
          totalSeats: 1,
          averageSpentPerBooking: { $divide: ["$totalSpent", "$totalBookings"] },
          averageSeatsPerBooking: { $divide: ["$totalSeats", "$totalBookings"] }
        }
      },
      { $sort: { totalBookings: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Revenue analysis by movie genre
router.get('/analytics/genre-revenue', async (req, res) => {
  try {
    const result = await Booking.aggregate([
      {
        $lookup: {
          from: "movies",
          localField: "movieId",
          foreignField: "_id",
          as: "movie"
        }
      },
      { $unwind: "$movie" },
      {
        $group: {
          _id: "$movie.genre",
          totalRevenue: { $sum: "$totalPrice" },
          totalBookings: { $sum: 1 },
          totalSeats: { $sum: "$seats" },
          uniqueMovies: { $addToSet: "$movieId" }
        }
      },
      {
        $project: {
          genre: "$_id",
          totalRevenue: 1,
          totalBookings: 1,
          totalSeats: 1,
          uniqueMoviesCount: { $size: "$uniqueMovies" },
          averageRevenuePerBooking: { $divide: ["$totalRevenue", "$totalBookings"] },
          averageSeatsPerBooking: { $divide: ["$totalSeats", "$totalBookings"] }
        }
      },
      { $sort: { totalRevenue: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. Monthly booking trends
router.get('/analytics/monthly-trends', async (req, res) => {
  try {
    const result = await Booking.aggregate([
      {
        $group: {
          _id: {
            year: { $year: "$bookingDate" },
            month: { $month: "$bookingDate" }
          },
          totalBookings: { $sum: 1 },
          totalRevenue: { $sum: "$totalPrice" },
          totalSeats: { $sum: "$seats" },
          uniqueUsers: { $addToSet: "$userId" },
          uniqueMovies: { $addToSet: "$movieId" }
        }
      },
      {
        $project: {
          year: "$_id.year",
          month: "$_id.month",
          monthName: {
            $switch: {
              branches: [
                { case: { $eq: ["$_id.month", 1] }, then: "January" },
                { case: { $eq: ["$_id.month", 2] }, then: "February" },
                { case: { $eq: ["$_id.month", 3] }, then: "March" },
                { case: { $eq: ["$_id.month", 4] }, then: "April" },
                { case: { $eq: ["$_id.month", 5] }, then: "May" },
                { case: { $eq: ["$_id.month", 6] }, then: "June" },
                { case: { $eq: ["$_id.month", 7] }, then: "July" },
                { case: { $eq: ["$_id.month", 8] }, then: "August" },
                { case: { $eq: ["$_id.month", 9] }, then: "September" },
                { case: { $eq: ["$_id.month", 10] }, then: "October" },
                { case: { $eq: ["$_id.month", 11] }, then: "November" },
                { case: { $eq: ["$_id.month", 12] }, then: "December" }
              ],
              default: "Unknown"
            }
          },
          totalBookings: 1,
          totalRevenue: 1,
          totalSeats: 1,
          uniqueUsersCount: { $size: "$uniqueUsers" },
          uniqueMoviesCount: { $size: "$uniqueMovies" },
          averageRevenuePerBooking: { $divide: ["$totalRevenue", "$totalBookings"] }
        }
      },
      { $sort: { year: 1, month: 1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. Top users by spending with detailed analysis
router.get('/analytics/top-spenders', async (req, res) => {
  try {
    const result = await Booking.aggregate([
      {
        $group: {
          _id: "$userId",
          totalSpent: { $sum: "$totalPrice" },
          totalBookings: { $sum: 1 },
          totalSeats: { $sum: "$seats" },
          favoriteShowTimes: { $addToSet: "$showTime" },
          bookingDates: { $push: "$bookingDate" }
        }
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },
      {
        $project: {
          userId: "$_id",
          userName: "$user.name",
          userEmail: "$user.email",
          userAge: "$user.age",
          totalSpent: 1,
          totalBookings: 1,
          totalSeats: 1,
          averageSpentPerBooking: { $divide: ["$totalSpent", "$totalBookings"] },
          averageSeatsPerBooking: { $divide: ["$totalSeats", "$totalBookings"] },
          favoriteShowTimesCount: { $size: "$favoriteShowTimes" },
          lastBookingDate: { $max: "$bookingDates" },
          firstBookingDate: { $min: "$bookingDates" }
        }
      },
      { $sort: { totalSpent: -1 } },
      { $limit: 10 }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
