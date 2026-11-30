import { defineStore } from "pinia";
import { ref, computed } from "vue";
import Booking from "../classes/Booking";
import { ROOM_TYPES, initialRooms, initialBookings } from "../data/Data";

const isValidDate = (value) =>{
    if(typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)){
        return false;
    }
    const [y, m, d] = value.split("-").map(Number);
    const date = new Date(y, m - 1, d);
    return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

const toDateString = (date) =>{
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + m + "-" + d;
}

const addDays = (value, days) =>{
    const [y, m, d] = value.split("-").map(Number);
    return toDateString(new Date(y, m - 1, d + days));
}

const formatDate = (value) =>{
    const [y, m, d] = value.split("-");
    return y + ". " + m + ". " + d + ".";
}

const checkPeriod = (checkIn, checkOut) =>{
    if(!checkIn || !checkOut){
        return "Az érkezés és a távozás dátuma kötelező.";
    }
    if(!isValidDate(checkIn) || !isValidDate(checkOut)){
        return "Érvénytelen dátum.";
    }
    if(checkIn >= checkOut){
        return "Az érkezés dátumának korábbinak kell lennie a távozás dátumánál.";
    }
    return "";
}

const normalizeData = (data) =>{
    return {
        guestName: String(data.guestName ?? "").trim(),
        roomNumber: Number(data.roomNumber) || null,
        checkIn: data.checkIn || "",
        checkOut: data.checkOut || "",
        guests: Number(data.guests)
    };
}

const normalizeText = (text) =>{
    return String(text).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

export const bookingState = defineStore("hotelBookings", ()=>{
    const rooms = ref([...initialRooms]);
    const bookings = ref([...initialBookings]);
    let nextId = Math.max(1000, ...bookings.value.map(b => b.getId())) + 1;

    const filterCheckIn = ref("2026-12-01");
    const filterCheckOut = ref("2026-12-02");
    const roomType = ref("");
    const onlyFree = ref(false);

    const search = ref("");
    const sortAsc = ref(true);

    const editingId = ref(null);
    const draft = ref(null);

    function getRooms(){
        return rooms.value;
    }

    function getRoomTypes(){
        return ROOM_TYPES;
    }

    function getRoomType(roomNumber){
        return rooms.value.find(r => r.getNumber() === roomNumber)?.getType() ?? "";
    }

    function getBookings(){
        return bookings.value;
    }

    function findConflict(roomNumber, checkIn, checkOut, ignoreId = null){
        return bookings.value.find(b =>
            b.getRoomNumber() === roomNumber &&
            b.getId() !== ignoreId &&
            b.overlaps(checkIn, checkOut)
        );
    }

    function isRoomFree(roomNumber, checkIn, checkOut, ignoreId = null){
        return !findConflict(roomNumber, checkIn, checkOut, ignoreId);
    }

    function validateBooking(data, ignoreId = null){
        const d = normalizeData(data);
        const errors = [];

        if(!d.guestName){
            errors.push("A vendég neve kötelező.");
        }

        const room = rooms.value.find(r => r.getNumber() === d.roomNumber);
        if(!d.roomNumber){
            errors.push("Válassz szobát.");
        }
        else if(!room){
            errors.push("A kiválasztott szoba nem létezik.");
        }

        const periodError = checkPeriod(d.checkIn, d.checkOut);
        if(periodError){
            errors.push(periodError);
        }

        if(!Number.isInteger(d.guests) || d.guests < 1){
            errors.push("Legalább 1 vendég szükséges.");
        }
        else if(room && d.guests > room.getCapacity()){
            errors.push(room.getNumber() + ". szoba: legfeljebb " + room.getCapacity() + " vendég fér el.");
        }

        if(room && !periodError){
            const conflict = findConflict(room.getNumber(), d.checkIn, d.checkOut, ignoreId);
            if(conflict){
                errors.push(room.getNumber() + ". szoba: ebben az időszakban már foglalt (" + conflict.getGuestName()
                    + ", " + formatDate(conflict.getCheckIn()) + " – " + formatDate(conflict.getCheckOut()) + ").");
            }
        }
        return errors;
    }

    function addBooking(data){
        const errors = validateBooking(data);
        if(errors.length > 0){
            return {ok: false, errors};
        }
        const d = normalizeData(data);
        const booking = new Booking(nextId++, d.guestName, d.roomNumber, d.checkIn, d.checkOut, d.guests);
        bookings.value.push(booking);
        return {ok: true, booking};
    }

    function updateBooking(id, data){
        const index = bookings.value.findIndex(b => b.getId() === id);
        if(index === -1){
            return {ok: false, errors: ["A foglalás nem található."]};
        }
        const errors = validateBooking(data, id);
        if(errors.length > 0){
            return {ok: false, errors};
        }
        const d = normalizeData(data);
        const booking = new Booking(id, d.guestName, d.roomNumber, d.checkIn, d.checkOut, d.guests);
        bookings.value[index] = booking;
        return {ok: true, booking};
    }

    function removeBooking(id){
        const before = bookings.value.length;
        bookings.value = bookings.value.filter(b => b.getId() !== id);
        if(editingId.value === id){
            cancelEdit();
        }
        return bookings.value.length < before;
    }

    const periodError = computed(()=>{
        if(!filterCheckIn.value && !filterCheckOut.value){
            return "";
        }
        return checkPeriod(filterCheckIn.value, filterCheckOut.value);
    });

    const periodActive = computed(()=>{
        return Boolean(filterCheckIn.value && filterCheckOut.value) && !periodError.value;
    });

    const roomsView = computed(()=>{
        return rooms.value
            .filter(r => !roomType.value || r.getType() === roomType.value)
            .map(r =>{
                let status = "unknown";
                if(periodActive.value){
                    status = isRoomFree(r.getNumber(), filterCheckIn.value, filterCheckOut.value) ? "free" : "booked";
                }
                return {room: r, status};
            })
            .filter(item => !onlyFree.value || item.status !== "booked");
    });

    function getRoomsView(){
        return roomsView.value;
    }

    function getPeriodError(){
        return periodError.value;
    }

    const visibleBookings = computed(()=>{
        const query = normalizeText(search.value);
        const direction = sortAsc.value ? 1 : -1;
        return bookings.value
            .filter(b => normalizeText(b.getGuestName()).includes(query))
            .sort((a, b) =>{
                if(a.getCheckIn() === b.getCheckIn()){
                    return (a.getId() - b.getId()) * direction;
                }
                return (a.getCheckIn() < b.getCheckIn() ? -1 : 1) * direction;
            });
    });

    function getVisibleBookings(){
        return visibleBookings.value;
    }

    function getStats(){
        const today = toDateString(new Date());
        const tomorrow = addDays(today, 1);
        return {
            roomCount: rooms.value.length,
            bookingCount: bookings.value.length,
            freeNowCount: rooms.value.filter(r => isRoomFree(r.getNumber(), today, tomorrow)).length
        };
    }

    const formBooking = computed(()=>{
        if(editingId.value !== null){
            return bookings.value.find(b => b.getId() === editingId.value) ?? null;
        }
        return draft.value;
    });

    function getFormBooking(){
        return formBooking.value;
    }

    function getEditingId(){
        return editingId.value;
    }

    function startNew(roomNumber){
        editingId.value = null;
        draft.value = new Booking(
            null, "", roomNumber,
            periodActive.value ? filterCheckIn.value : "",
            periodActive.value ? filterCheckOut.value : "",
            1
        );
    }

    function startEdit(id){
        draft.value = null;
        editingId.value = id;
    }

    function cancelEdit(){
        editingId.value = null;
        draft.value = null;
    }

    return {
        filterCheckIn, filterCheckOut, roomType, onlyFree, search, sortAsc,
        getRooms, getRoomTypes, getRoomType, getBookings,
        isRoomFree, validateBooking, addBooking, updateBooking, removeBooking,
        getRoomsView, getPeriodError, getVisibleBookings, getStats,
        getFormBooking, getEditingId, startNew, startEdit, cancelEdit
    };
});