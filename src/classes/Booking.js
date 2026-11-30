export default class Booking {
    #id;
    #guestName;
    #roomNumber;
    #checkIn;
    #checkOut;
    #guests;

    constructor(id, guestName, roomNumber, checkIn, checkOut, guests) {
        this.setId(id);
        this.setGuestName(guestName);
        this.setRoomNumber(roomNumber);
        this.setCheckIn(checkIn);
        this.setCheckOut(checkOut);
        this.setGuests(guests);

        this.setId = this.setId.bind(this);
        this.setGuestName = this.setGuestName.bind(this);
        this.setRoomNumber = this.setRoomNumber.bind(this);
        this.setCheckIn = this.setCheckIn.bind(this);
        this.setCheckOut = this.setCheckOut.bind(this);
        this.setGuests = this.setGuests.bind(this);
        this.getId = this.getId.bind(this);
        this.getGuestName = this.getGuestName.bind(this);
        this.getRoomNumber = this.getRoomNumber.bind(this);
        this.getCheckIn = this.getCheckIn.bind(this);
        this.getCheckOut = this.getCheckOut.bind(this);
        this.getGuests = this.getGuests.bind(this);
        this.overlaps = this.overlaps.bind(this);
    }

    setId(id) {
        this.#id = id;
    }

    setGuestName(guestName) {
        this.#guestName = guestName;
    }

    setRoomNumber(roomNumber) {
        this.#roomNumber = roomNumber;
    }

    setCheckIn(checkIn) {
        this.#checkIn = checkIn;
    }

    setCheckOut(checkOut) {
        this.#checkOut = checkOut;
    }

    setGuests(guests) {
        this.#guests = guests;
    }

    getId() {
        return this.#id;
    }

    getGuestName() {
        return this.#guestName;
    }

    getRoomNumber() {
        return this.#roomNumber;
    }

    getCheckIn() {
        return this.#checkIn;
    }

    getCheckOut() {
        return this.#checkOut;
    }

    getGuests() {
        return this.#guests;
    }

    overlaps(checkIn, checkOut) {
        return checkIn < this.#checkOut && checkOut > this.#checkIn;
    }
}