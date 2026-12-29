/**
 * Assignment 4: Railway Ticket Booking GraphQL API
 * Multi-relational GraphQL schema using programmatic graphql types
 * with nested resolvers, SeatClass enum, BookingInput, and seat validation.
 */
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const {
  GraphQLSchema,
  GraphQLObjectType,
  GraphQLEnumType,
  GraphQLInputObjectType,
  GraphQLString,
  GraphQLInt,
  GraphQLID,
  GraphQLList,
  GraphQLNonNull,
  GraphQLError,
} = require('graphql');

const app = express();
const PORT = process.env.PORT || 4001;

// In-memory relational data store
const trains = [
  { id: 'T1', trainNumber: '12301', name: 'Rajdhani Express', source: 'Delhi', destination: 'Kolkata', availableSeats: 3 },
  { id: 'T2', trainNumber: '12951', name: 'Mumbai Rajdhani', source: 'Mumbai', destination: 'Delhi', availableSeats: 2 },
  { id: 'T3', trainNumber: '12004', name: 'Lucknow Shatabdi', source: 'Delhi', destination: 'Lucknow', availableSeats: 0 },
  { id: 'T4', trainNumber: '12259', name: 'Sealdah Duronto', source: 'Delhi', destination: 'Kolkata', availableSeats: 5 },
];

const passengers = [
  { id: 'P1', name: 'Roshani Singh', age: 20 },
  { id: 'P2', name: 'Aarav Sharma', age: 22 },
];

const bookings = [
  { pnr: 'PNR100001', trainId: 'T1', passengerId: 'P1', seatClass: 'AC_3', status: 'CONFIRMED' },
];

let passengerCounter = 3;
let pnrCounter = 100002;

// Enum: SeatClass
const SeatClassEnum = new GraphQLEnumType({
  name: 'SeatClass',
  values: {
    SLEEPER: { value: 'SLEEPER' },
    AC_3: { value: 'AC_3' },
    AC_2: { value: 'AC_2' },
  },
});

// Enum: BookingStatus
const BookingStatusEnum = new GraphQLEnumType({
  name: 'BookingStatus',
  values: {
    CONFIRMED: { value: 'CONFIRMED' },
    CANCELLED: { value: 'CANCELLED' },
  },
});

// Forward declaration for circular nested references
const TrainType = new GraphQLObjectType({
  name: 'Train',
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    trainNumber: { type: new GraphQLNonNull(GraphQLString) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    source: { type: new GraphQLNonNull(GraphQLString) },
    destination: { type: new GraphQLNonNull(GraphQLString) },
    availableSeats: { type: new GraphQLNonNull(GraphQLInt) },
  }),
});

const BookingType = new GraphQLObjectType({
  name: 'Booking',
  fields: () => ({
    pnr: { type: new GraphQLNonNull(GraphQLString) },
    seatClass: { type: new GraphQLNonNull(SeatClassEnum) },
    status: { type: new GraphQLNonNull(BookingStatusEnum) },
    train: {
      type: new GraphQLNonNull(TrainType),
      resolve: (booking) => trains.find((t) => t.id === booking.trainId),
    },
    passenger: {
      type: new GraphQLNonNull(PassengerType),
      resolve: (booking) => passengers.find((p) => p.id === booking.passengerId),
    },
  }),
});

const PassengerType = new GraphQLObjectType({
  name: 'Passenger',
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    age: { type: new GraphQLNonNull(GraphQLInt) },
    bookings: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(BookingType))),
      resolve: (passenger) => bookings.filter((b) => b.passengerId === passenger.id),
    },
  }),
});

// Input Type: BookingInput
const BookingInputType = new GraphQLInputObjectType({
  name: 'BookingInput',
  fields: {
    trainId: { type: new GraphQLNonNull(GraphQLID) },
    passengerName: { type: new GraphQLNonNull(GraphQLString) },
    passengerAge: { type: new GraphQLNonNull(GraphQLInt) },
    seatClass: { type: new GraphQLNonNull(SeatClassEnum) },
  },
});

// Root Query
const RootQueryType = new GraphQLObjectType({
  name: 'Query',
  fields: {
    searchTrains: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(TrainType))),
      args: {
        source: { type: new GraphQLNonNull(GraphQLString) },
        destination: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: (_, { source, destination }) => {
        const s = source.trim().toLowerCase();
        const d = destination.trim().toLowerCase();
        return trains.filter(
          (t) => t.source.toLowerCase() === s && t.destination.toLowerCase() === d
        );
      },
    },
    bookingByPNR: {
      type: BookingType,
      args: {
        pnr: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: (_, { pnr }) => {
        const booking = bookings.find((b) => b.pnr.toUpperCase() === pnr.trim().toUpperCase());
        if (!booking) {
          throw new GraphQLError(`No booking found for PNR "${pnr}".`);
        }
        return booking;
      },
    },
    allTrains: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(TrainType))),
      resolve: () => trains,
    },
    allPassengers: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(PassengerType))),
      resolve: () => passengers,
    },
  },
});

// Root Mutation
const RootMutationType = new GraphQLObjectType({
  name: 'Mutation',
  fields: {
    bookTicket: {
      type: new GraphQLNonNull(BookingType),
      args: {
        input: { type: new GraphQLNonNull(BookingInputType) },
      },
      resolve: (_, { input }) => {
        const train = trains.find(
          (t) => t.id === input.trainId || t.trainNumber === input.trainId
        );
        if (!train) {
          throw new GraphQLError(`Train "${input.trainId}" not found.`);
        }
        if (input.passengerAge <= 0) {
          throw new GraphQLError('Passenger age must be greater than 0.');
        }
        if (train.availableSeats <= 0) {
          throw new GraphQLError(
            `Booking failed: No seats available on ${train.name} (${train.trainNumber}).`
          );
        }

        // Reuse existing passenger or create new one
        let passenger = passengers.find(
          (p) =>
            p.name.toLowerCase() === input.passengerName.trim().toLowerCase() &&
            p.age === input.passengerAge
        );
        if (!passenger) {
          passenger = {
            id: `P${passengerCounter++}`,
            name: input.passengerName.trim(),
            age: input.passengerAge,
          };
          passengers.push(passenger);
        }

        // Deduct seat and create booking
        train.availableSeats -= 1;
        const newBooking = {
          pnr: `PNR${pnrCounter++}`,
          trainId: train.id,
          passengerId: passenger.id,
          seatClass: input.seatClass,
          status: 'CONFIRMED',
        };
        bookings.push(newBooking);
        return newBooking;
      },
    },
    cancelTicket: {
      type: new GraphQLNonNull(BookingType),
      args: {
        pnr: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: (_, { pnr }) => {
        const booking = bookings.find((b) => b.pnr.toUpperCase() === pnr.trim().toUpperCase());
        if (!booking) {
          throw new GraphQLError(`Booking with PNR "${pnr}" not found.`);
        }
        if (booking.status === 'CANCELLED') {
          throw new GraphQLError(`Ticket ${booking.pnr} is already cancelled.`);
        }

        booking.status = 'CANCELLED';
        const train = trains.find((t) => t.id === booking.trainId);
        if (train) {
          train.availableSeats += 1;
        }
        return booking;
      },
    },
  },
});

const schema = new GraphQLSchema({
  query: RootQueryType,
  mutation: RootMutationType,
});

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    graphiql: true,
    customFormatErrorFn: (err) => ({
      message: err.message,
      path: err.path,
    }),
  })
);

app.get('/', (req, res) => {
  res.redirect('/graphql');
});

app.listen(PORT, () => {
  console.log(`Railway GraphQL API running at http://localhost:${PORT}/graphql`);
});
