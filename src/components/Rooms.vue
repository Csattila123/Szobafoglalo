<script setup>
import { ref } from 'vue';


const roomType = ref("");
const toDate = ref("");
const fromDate = ref("");

</script>

<template>
    <div class="d-flex">
        <form>
            <div>
                <label class="form-label">Érkezés</label>
                <input v-model="fromDate" type="date" class="form-control">
            </div>
            <div class="mx-5">
                <label class="form-label">Távozás</label>
                <input v-model="toDate" type="date" class="form-control">
            </div>
            <div>
                <label class="form-label">Szobatípus</label>
                <select v-model="roomType" class="form-select">
                    <option selected value="0">Mindegyik</option>
                    <option value="1">Egyágyas</option>
                    <option value="2">Kétágyas</option>
                    <option value="3">Lakosztály</option>
                </select>
            </div>
        </form>
    </div>

    <div class="d-flex flex-wrap my-5">
        <div class="card" style="width: 18rem;">
            <div class="card-body">
                <p class="card-text">Egyágyas</p>
                <h5 class="card-title">101. Szoba</h5>
                <div class="d-flex justify-content-between my-3">
                    <small>1 fő</small>
                    <small>18 900 Ft / éj</small>
                </div>
                <a href="#" class="btn btn-success w-100">Szoba foglalása</a>
            </div>
        </div>
    </div>
</template>

<style scoped>
p {
    font-size: 15px;
}

.card-text {
    color: #ffa500;
    text-transform: uppercase;
}
</style>
