<script setup>
import { computed } from 'vue';

const props = defineProps({
    room: Object,
    status: String
});
const emit = defineEmits(["book"]);

const statusText = computed(()=>{
    if(props.status === "free"){
        return "Szabad";
    }
    return props.status === "booked" ? "Foglalt" : "";
});

const statusClass = computed(()=>{
    return props.status === "free" ? "bg-success" : "bg-danger";
});
</script>

<template>
    <div class="card h-100">
        <div class="card-body">
            <span v-if="statusText" class="badge" :class="statusClass">{{ statusText }}</span>
            <h5 class="card-title">{{ room.getNumber() }}. szoba</h5>
            <p class="card-text">
                {{ room.getType() }} - {{ room.getCapacity() }} fő - {{ room.getPricePerNight() }} Ft / éj
            </p>
            <button type="button" class="w-100 btn btn-success" @click="emit('book', room.getNumber())">Szoba foglalása</button>
        </div>
    </div>
</template>

<style scoped></style>