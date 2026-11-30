<script setup>
import { ref, watch } from 'vue';
import { bookingState } from '../state/state.js';

const state = bookingState();

const guestName = ref("");
const roomNumber = ref("");
const checkIn = ref("");
const checkOut = ref("");
const guests = ref(1);

const errors = ref([]);
const message = ref("");

const clear = () =>{
    guestName.value = "";
    roomNumber.value = "";
    checkIn.value = "";
    checkOut.value = "";
    guests.value = 1;
}

watch(()=> state.getFormBooking(), (booking)=>{
    errors.value = [];
    if(booking === null){
        clear();
        return;
    }
    message.value = "";
    guestName.value = booking.getGuestName();
    roomNumber.value = booking.getRoomNumber();
    checkIn.value = booking.getCheckIn();
    checkOut.value = booking.getCheckOut();
    guests.value = booking.getGuests();
}, {immediate: true});

const save = () =>{
    const data = {
        guestName: guestName.value,
        roomNumber: roomNumber.value,
        checkIn: checkIn.value,
        checkOut: checkOut.value,
        guests: guests.value
    };

    const id = state.getEditingId();
    const result = id === null ? state.addBooking(data) : state.updateBooking(id, data);

    if(!result.ok){
        errors.value = result.errors;
        message.value = "";
        return;
    }

    message.value = (id === null ? "Foglalás rögzítve: #" : "Foglalás módosítva: #") + result.booking.getId();
    state.cancelEdit();
    clear();
    errors.value = [];
}

const cancel = () =>{
    state.cancelEdit();
    clear();
    errors.value = [];
}
</script>

<template>
    <section id="form" class="border-bottom py-4">
        <div class="container">
            <h2>{{ state.getEditingId() === null ? "Új foglalás" : "Foglalás módosítása" }}</h2>

            <div v-if="errors.length > 0" class="alert alert-danger">
                <ul class="mb-0">
                    <li v-for="error in errors" :key="error">{{ error }}</li>
                </ul>
            </div>
            <div v-if="message" class="alert alert-success">{{ message }}</div>

            <div class="mb-3">
                <label class="form-label">Vendég neve:</label>
                <input type="text" v-model="guestName" class="form-control">
            </div>
            <div class="mb-3">
                <label class="form-label">Szoba:</label>
                <select v-model.number="roomNumber" class="form-select">
                    <option value="">Válassz szobát</option>
                    <option v-for="room in state.getRooms()" :key="room.getNumber()" :value="room.getNumber()">
                        {{ room.getNumber() }}. szoba ({{ room.getType() }}, {{ room.getCapacity() }} fő)
                    </option>
                </select>
            </div>
            <div class="row">
                <div class="col-md-4 mb-3">
                    <label class="form-label">Érkezés:</label>
                    <input type="date" v-model="checkIn" class="form-control">
                </div>
                <div class="col-md-4 mb-3">
                    <label class="form-label">Távozás:</label>
                    <input type="date" v-model="checkOut" class="form-control">
                </div>
                <div class="col-md-4 mb-3">
                    <label class="form-label">Vendégek száma:</label>
                    <input type="number" min="1" v-model.number="guests" class="form-control">
                </div>
            </div>
            <div class="mb-3">
                <button type="button" class="w-100 btn btn-success" @click="save">
                    {{ state.getEditingId() === null ? "Foglalás rögzítése" : "Módosítás mentése" }}
                </button>
            </div>
            <div class="mb-3" v-if="state.getFormBooking() !== null">
                <button type="button" class="w-100 btn btn-outline-secondary" @click="cancel">Mégse</button>
            </div>
        </div>
    </section>
</template>

<style scoped></style>