import Room from "../classes/Room";
import Booking from "../classes/Booking";

export const ROOM_TYPES = ["egyágyas", "kétágyas", "lakosztály"];

export const initialRooms = [
    new Room(101, "egyágyas", 1, 18900),
    new Room(102, "egyágyas", 1, 18900),
    new Room(103, "kétágyas", 2, 28900),
    new Room(104, "kétágyas", 2, 28900),
    new Room(201, "kétágyas", 2, 34900),
    new Room(202, "lakosztály", 4, 54900),
    new Room(203, "lakosztály", 4, 59900),
    new Room(301, "lakosztály", 6, 74900)
];

export const initialBookings = [
    new Booking(1001, "Kovács Anna", 101, "2026-12-02", "2026-12-05", 1),
    new Booking(1002, "Nagy Bence", 103, "2026-12-04", "2026-12-08", 2),
    new Booking(1003, "Szabó család", 202, "2026-12-10", "2026-12-14", 4),
    new Booking(1004, "Tóth Eszter", 104, "2026-12-16", "2026-12-19", 2),
    new Booking(1005, "Varga Dániel", 203, "2026-12-20", "2026-12-27", 3)
];