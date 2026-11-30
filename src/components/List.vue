<script setup>
import { computed } from 'vue';
import BookingRow from './BookingRow.vue';
import { bookingState } from '../state/state';

const state = bookingState();

const bookings = computed(()=>{
    return state.getVisibleBookings();
});

const toggleSort = () =>{
    state.sortAsc = !state.sortAsc;
}

const edit = (id) =>{
    state.startEdit(id);
    document.getElementById("form")?.scrollIntoView({behavior: "smooth"});
}

const remove = (id) =>{
    if(confirm("Biztosan törölni szeretnéd a(z) #" + id + " foglalást?")){
        state.removeBooking(id);
    }
}
</script>

<template>
    <section class="py-4">
        <div class="container">
            <h2>Foglalások</h2>
            <div class="row g-3 mb-3">
                <div class="col-md-8">
                    <input type="text" v-model="state.search" class="form-control" placeholder="Keresés vendégnév alapján...">
                </div>
                <div class="col-md-4">
                    <button type="button" class="w-100 btn btn-outline-success" @click="toggleSort">
                        Érkezés szerint: {{ state.sortAsc ? "növekvő" : "csökkenő" }}
                    </button>
                </div>
            </div>

            <table v-if="bookings.length > 0" class="table align-middle">
                <thead>
                    <tr>
                        <th>Azonosító</th>
                        <th>Vendég</th>
                        <th>Szoba</th>
                        <th>Időszak</th>
                        <th>Fő</th>
                        <th class="text-end">Műveletek</th>
                    </tr>
                </thead>
                <tbody>
                    <BookingRow
                        v-for="booking in bookings"
                        :key="booking.getId()"
                        :booking="booking"
                        :room-type="state.getRoomType(booking.getRoomNumber())"
                        @edit="edit"
                        @delete="remove"
                    />
                </tbody>
            </table>
            <p v-else>Nincs találat.</p>
        </div>
    </section>
</template>

<style scoped></style>