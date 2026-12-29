# Assignment 4: Railway Ticket Booking GraphQL API

Multi-relational GraphQL API using Express and `express-graphql` with GraphiQL enabled, nested resolvers (`Train`, `Passenger`, `Booking`), `SeatClass` enum (`SLEEPER`, `AC_3`, `AC_2`), `BookingInput` type, and seat-availability validation.

## Setup & Run
```bash
npm install
npm start
```
Open `http://localhost:4001/graphql`.

## Sample Queries & Mutations
```graphql
# 1. Search trains by route
query {
  searchTrains(source: "Delhi", destination: "Kolkata") {
    id
    trainNumber
    name
    availableSeats
  }
}

# 2. Fetch nested booking by PNR
query {
  bookingByPNR(pnr: "PNR100001") {
    pnr
    seatClass
    status
    train { name trainNumber availableSeats }
    passenger {
      name
      age
      bookings { pnr status }
    }
  }
}

# 3. Book a ticket
mutation {
  bookTicket(input: {
    trainId: "T1"
    passengerName: "Priya Verma"
    passengerAge: 21
    seatClass: AC_2
  }) {
    pnr
    status
    seatClass
    train { name availableSeats }
    passenger { name }
  }
}

# 4. Cancel a ticket (restores seat)
mutation {
  cancelTicket(pnr: "PNR100002") {
    pnr
    status
    train { name availableSeats }
  }
}
```
