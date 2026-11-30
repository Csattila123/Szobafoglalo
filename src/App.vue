<script setup>
import ReservationForm from './components/ReservationForm.vue';
import Reservations from './components/Reservations.vue';
import Rooms from './components/Rooms.vue';


</script>

<template>
	<header>

	</header>
	<main class="my-5">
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
		<div class="container">
			<div class="d-flex flex-wrap justify-content-between">
				<p class="m-0">&copy; 2026 Hotel</p>
				<p class="m-0">Recepciós foglaláskezelő</p>
			</div>
		</div>
	</footer>
</template>

<style scoped>
footer {
	padding: 30px;
	background-color: #006400;
	color: #fff;
}
</style>
