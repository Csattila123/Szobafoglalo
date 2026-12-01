<script setup>
import { computed, watch } from 'vue';
import RoomCard from './RoomCard.vue';
import { bookingState } from '../state/State.js';

const state = bookingState();

const rooms = computed(() => {
    return state.getRoomsView();
});

const nextDay = (value) => {
    const [y, m, d] = value.split("-").map(Number);
    const date = new Date(y, m - 1, d + 1);
    return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
}

watch(() => state.filterCheckIn, (checkIn) => {
    if (checkIn && state.filterCheckOut && checkIn >= state.filterCheckOut) {
        state.filterCheckOut = nextDay(checkIn);
    }
});

const book = (roomNumber) => {
    state.startNew(roomNumber);
    document.getElementById("reservation")?.scrollIntoView({ behavior: "smooth" });
}
</script>

<template>
    <section class="border-bottom py-4">
        <div class="container">
            <div class="row g-3 mb-3">
                <div class="col-md-3">
                    <label class="form-label">Érkezés:</label>
                    <input type="date" v-model="state.filterCheckIn" class="form-control">
                </div>
                <div class="col-md-3">
                    <label class="form-label">Távozás:</label>
                    <input type="date" v-model="state.filterCheckOut" class="form-control">
                </div>
                <div class="col-md-3">
                    <label class="form-label">Szobatípus:</label>
                    <select v-model="state.roomType" class="form-select">
                        <option value="">Mindegyik</option>
                        <option v-for="type in state.getRoomTypes()" :key="type" :value="type">{{ type }}</option>
                    </select>
                </div>
                <div class="col-md-3 d-flex align-items-end">
                    <div class="form-check">
                        <input type="checkbox" v-model="state.onlyFree" id="onlyFree" class="form-check-input">
                        <label for="onlyFree" class="form-check-label">Csak szabad szobák</label>
                    </div>
                </div>
            </div>

            <div v-if="state.getPeriodError()" class="alert alert-danger">{{ state.getPeriodError() }}</div>

            <div class="row g-3">
                <div v-for="item in rooms" :key="item.room.getNumber()" class="col-sm-6 col-lg-3">
                    <RoomCard :room="item.room" :status="item.status" @book="book" />
                </div>
            </div>
            <p v-if="rooms.length === 0">Nincs a feltételeknek megfelelő szoba.</p>
        </div>
    </section>
</template>

<style scoped></style>