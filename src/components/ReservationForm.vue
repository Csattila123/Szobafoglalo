<script setup>
import { ref, computed, watch } from 'vue';
import { bookingState } from '../state/State.js';

const state = bookingState();

const name = ref("");
const room = ref("");
const guests = ref("");
const fromDate = ref("");
const toDate = ref("");

const errors = ref([]);
const message = ref("");

const isEditing = computed(() => {
    return state.getEditingId() !== null;
});

const clear = () => {
    name.value = "";
    room.value = "";
    guests.value = "";
    fromDate.value = "";
    toDate.value = "";
}

watch(() => state.getFormBooking(), (booking) => {
    errors.value = [];
    if (booking === null) {
        clear();
        return;
    }
    message.value = "";
    name.value = booking.getGuestName();
    room.value = booking.getRoomNumber();
    guests.value = booking.getGuests();
    fromDate.value = booking.getCheckIn();
    toDate.value = booking.getCheckOut();
}, { immediate: true });

const save = () => {
    const data = {
        guestName: name.value,
        roomNumber: room.value,
        checkIn: fromDate.value,
        checkOut: toDate.value,
        guests: guests.value
    };

    const id = state.getEditingId();
    const result = id === null ? state.addBooking(data) : state.updateBooking(id, data);

    if (!result.ok) {
        errors.value = result.errors;
        message.value = "";
        return;
    }

    message.value = (id === null ? "Foglalás rögzítve: #" : "Foglalás módosítva: #") + result.booking.getId();

    state.filterCheckOut = result.booking.getCheckOut();
    state.filterCheckIn = result.booking.getCheckIn();
    state.cancelEdit();
    clear();
    errors.value = [];
}

const cancel = () => {
    state.cancelEdit();
    clear();
    errors.value = [];
}
</script>

<template>
    <div class="row rounded p-5">
        <div class="col-lg-6">
            <p class="smallText">Foglaláskezelés</p>
            <h2>Az érkezéstől a távozásig, egyszerűen</h2>
            <p>A rendszer automatikusan ellenőrzi a dátumokat, a szoba kapacítását és az esetleges ütközéseket</p>
            <ul>
                <li>Azonnali elérhetőség-ellenőrzés</li>
                <li>Biztonságpos módosítás</li>
                <li>Egyértelmű visszajelzések</li>
            </ul>
        </div>
        <div class="col-lg-6">
            <p class="smallText">Gyors ügyintézés</p>
            <h2>{{ isEditing ? "Foglalás módosítása" : "Új foglalás" }}</h2>
            <p>Minden mező kitöltése kötelező</p>

            <div v-if="errors.length > 0" class="alert alert-danger">
                <ul class="mb-0 ps-3">
                    <li v-for="error in errors" :key="error">{{ error }}</li>
                </ul>
            </div>
            <div v-if="message" class="alert alert-success">{{ message }}</div>

            <form @submit.prevent="save">
                <div>
                    <label class="form-label">Vendég neve</label>
                    <input v-model="name" type="text" class="form-control" placeholder="pl. Kiss Júlia">
                </div>
                <div class="d-flex flex-wrap justify-content-between my-3">
                    <div class="mb-3">
                        <label class="form-label">Szoba</label>
                        <select v-model.number="room" class="form-select">
                            <option value="">Válasszon szobát</option>
                            <option v-for="r in state.getRooms()" :key="r.getNumber()" :value="r.getNumber()">
                                {{ r.getNumber() }}. szoba ({{ r.getType() }}, {{ r.getCapacity() }} fő)
                            </option>
                        </select>
                    </div>

                    <div>
                        <label class="form-label">Vendégek</label>
                        <input v-model.number="guests" type="number" min="1" class="form-control" placeholder="1">
                    </div>
                </div>

                <div class="d-flex flex-wrap justify-content-between my-3">
                    <div class="mb-3">
                        <label class="form-label">Érkezés</label>
                        <input v-model="fromDate" type="date" class="form-control">
                    </div>
                    <div>
                        <label class="form-label">Távozás</label>
                        <input v-model="toDate" type="date" class="form-control">
                    </div>
                </div>

                <div>
                    <button type="submit" class="btn btn-success w-100">
                        {{ isEditing ? "Módosítás mentése" : "Foglalás rögzítése" }}
                    </button>
                </div>
                <div v-if="state.getFormBooking() !== null" class="mt-2">
                    <button type="button" class="btn btn-outline-secondary w-100" @click="cancel">Mégse</button>
                </div>
            </form>
        </div>
    </div>
</template>

<style scoped>
.row {
    background-color: rgba(255, 165, 0, 0.2);
}

.smallText {
    color: #ffa500;
    text-transform: uppercase;
}
</style>