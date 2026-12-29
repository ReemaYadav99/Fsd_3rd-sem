# Schema Diagram & Expected Outputs — Assignment 4

```mermaid
erDiagram
  TRAIN ||--o{ BOOKING : has
  PASSENGER ||--o{ BOOKING : makes
  TRAIN {
    ID id
    String trainNumber
    String name
    String source
    String destination
    Int availableSeats
  }
  PASSENGER {
    ID id
    String name
    Int age
  }
  BOOKING {
    String pnr
    SeatClass seatClass
    BookingStatus status
  }
```
- Booking on `T3` (`availableSeats: 0`) returns GraphQL error: `"Booking failed: No seats available on Lucknow Shatabdi (12004)."`
- Cancelling restores `availableSeats` by `+1` and rejects double cancellations.
