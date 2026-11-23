<script setup>
import ReservationForm from './components/ReservationForm.vue';
import Reservations from './components/Reservations.vue';
import Rooms from './components/Rooms.vue';


</script>

<template>
	<header>

	</header>
	<main>
		<div class="container">
			<h2>Szobák elérhetősége</h2>
			<p>Válasszon időszakot a pontos foglaltság megtekintéshez</p>
			<Rooms />
		</div>

		<div class="container my-5">
			<ReservationForm />
		</div>

		<div class="container mt-5">
			<h2>Aktív foglalások</h2>
			<Reservations />
		</div>
	</main>
	<footer>
		<p class="text-center">Minden jog fenntartva!</p>
	</footer>
</template>

<style scoped></style>
