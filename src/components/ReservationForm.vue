<script setup>
import { ref } from 'vue';

const name = ref("");
const room = ref("");
const guests = ref("");
const fromDate = ref("");
const toDate = ref("");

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
            <h2>Új foglalás</h2>
            <p>Minden mező kitöltése kötelező</p>

            <form>
                <div>
                    <label class="form-label">Vendég neve</label>
                    <input v-model="name" type="text" class="form-control">
                </div>
                <div class="d-flex flex-wrap justify-content-between my-3">
                    <div class="mb-3">
                        <label class="form-label">Szobatípus</label>
                        <select v-model="room" class="form-select">
                            <option selected value="0">Válasszon szobát</option>
                            <option value="1">Szoba név ide</option>
                        </select>
                    </div>

                    <div>
                        <label class="form-label">Vendégek</label>
                        <input v-model="guests" type="number" class="form-control">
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
                    <button type="button" class="btn btn-success w-100">Foglalás rögzítése</button>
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
