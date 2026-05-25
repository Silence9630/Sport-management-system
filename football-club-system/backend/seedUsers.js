const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models (adjust path if needed)
const User = require('./models/User');
const Player = require('./models/Player');
const Coach = require('./models/Coach');

async function seedUsers() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/football_club');
    console.log('Connected to MongoDB');

    // Delete existing test users (optional)
    await User.deleteMany({ email: { $in: ['coach@club.com', 'player@club.com', 'accountant@club.com'] } });
    await Player.deleteMany({ playerName: 'Demo Player' });
    await Coach.deleteMany({ coachName: 'Demo Coach' });

    // 1. Create Coach
    const coach = new Coach({ coachName: 'Demo Coach', role: 'Head Coach', phone: '1234567890' });
    await coach.save();
    const coachUser = new User({
      name: 'Demo Coach',
      email: 'coach@club.com',
      password: 'coach123',
      role: 'coach',
      referenceId: coach._id
    });
    await coachUser.save();
    coach.userId = coachUser._id;
    await coach.save();

    // 2. Create Player
    const player = new Player({ playerName: 'Demo Player', age: 25, position: 'Forward', jerseyNumber: 10, nationality: 'Local' });
    await player.save();
    const playerUser = new User({
      name: 'Demo Player',
      email: 'player@club.com',
      password: 'player123',
      role: 'player',
      referenceId: player._id
    });
    await playerUser.save();
    player.userId = playerUser._id;
    await player.save();

    // 3. Create Accountant (no separate model needed, only User)
    const accountantUser = new User({
      name: 'Club Accountant',
      email: 'accountant@club.com',
      password: 'acc123',
      role: 'accountant',
      referenceId: null
    });
    await accountantUser.save();

    console.log('✅ All default users created successfully!');
    console.log('Coach: coach@club.com / coach123');
    console.log('Player: player@club.com / player123');
    console.log('Accountant: accountant@club.com / acc123');

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding users:', err);
    process.exit(1);
  }
}

seedUsers();