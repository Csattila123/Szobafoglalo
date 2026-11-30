<script setup>
defineProps({
    booking: Object,
    roomType: String
});
const emit = defineEmits(["edit", "delete"]);
</script>

<template>
    <tr>
        <td>#{{ booking.getId() }}</td>
        <td>{{ booking.getGuestName() }}</td>
        <td>{{ booking.getRoomNumber() }} ({{ roomType }})</td>
        <td>{{ booking.getCheckIn() }} → {{ booking.getCheckOut() }}</td>
        <td>{{ booking.getGuests() }}</td>
        <td class="text-end">
            <button type="button" class="btn btn-primary btn-sm me-2" @click="emit('edit', booking.getId())">Szerkesztés</button>
            <button type="button" class="btn btn-danger btn-sm" @click="emit('delete', booking.getId())">Törlés</button>
        </td>
    </tr>
</template>

<style scoped></style>