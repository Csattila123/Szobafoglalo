<script setup>
import { computed } from 'vue';
import { bookingState } from '../state/State.js';

const state = bookingState();

const bookings = computed(() => {
    return state.getVisibleBookings();
});

const formatDate = (value) => {
    const [y, m, d] = value.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("hu-HU", { year: "numeric", month: "short", day: "numeric" });
}

const toggleSort = () => {
    state.sortAsc = !state.sortAsc;
}

const edit = (id) => {
    state.startEdit(id);
    document.getElementById("reservation")?.scrollIntoView({ behavior: "smooth" });
}

const remove = (id) => {
    if (confirm("Biztosan törölni szeretnéd a(z) #" + id + " foglalást?")) {
        state.removeBooking(id);
    }
}
</script>

<template>
    <div class="d-flex flex-wrap justify-content-between mb-4">
        <p>Érkezési dátum szerint rendezve.</p>
        <input v-model="state.search" type="text" class="form-control w-50" placeholder="Keresés vendégnév alapján">
    </div>

    <div>
        <table class="table align-middle">
            <thead>
                <tr>
                    <th scope="col">Azonosító</th>
                    <th scope="col">Vendég</th>
                    <th scope="col">Szoba</th>
                    <th scope="col" class="sortable" title="Rendezés érkezési dátum szerint" @click="toggleSort">
                        Időszak<i class="bi" :class="state.sortAsc ? 'bi-arrow-up' : 'bi-arrow-down'"></i>
                    </th>
                    <th scope="col">Fő</th>
                    <th scope="col">Műveletek</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="booking in bookings" :key="booking.getId()">
                    <th scope="row">#{{ booking.getId() }}</th>
                    <td>{{ booking.getGuestName() }}</td>
                    <td>
                        {{ booking.getRoomNumber() }}
                        <small class="d-block text-secondary text-capitalize">{{ state.getRoomType(booking.getRoomNumber()) }}</small>
                    </td>
                    <td>{{ formatDate(booking.getCheckIn()) }} → {{ formatDate(booking.getCheckOut()) }}</td>
                    <td>{{ booking.getGuests() }}</td>
                    <td>
                        <div class="d-flex">
                            <i class="bi bi-pencil" title="Szerkesztés" @click="edit(booking.getId())"></i>
                            <i class="bi bi-trash" title="Törlés" @click="remove(booking.getId())"></i>
                        </div>
                    </td>
                </tr>
                <tr v-if="bookings.length === 0">
                    <td colspan="6" class="text-center text-secondary py-4">Nincs találat.</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<style scoped>
thead th{
    text-transform: uppercase;
    font-size: 15px;
}

.sortable{
    cursor: pointer;
    user-select: none;
}

.bi{
    cursor: pointer;
    margin: 0px 5px;
}

.bi-pencil{
    color: #add8e6;
    border: #add8e6 2px solid;
    padding: 5px;
    font-size: 25px;
}

.bi-pencil:hover{
    background-color: #add8e6;
    color: #000;
}

.bi-trash{
    color: #ff0000;
    border: #ff0000 2px solid;
    padding: 5px;
    font-size: 25px;
}

.bi-trash:hover{
    background-color: #ff0000;
    color: #000;
}
</style>