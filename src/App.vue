<script setup>
import ReservationForm from './components/ReservationForm.vue';
import Reservations from './components/Reservations.vue';
import Rooms from './components/Rooms.vue';
</script>

<template>
	<header>
		<div class="navBackground">
			<nav class="navbar navbar-expand-lg bg-body-tertiary container">
				<div class="container-fluid">
					<a class="navbar-brand fs-1" href="#"><i class="bi bi-buildings-fill"></i> Hotel</a>
					<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
						aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
						<span class="navbar-toggler-icon"></span>
					</button>
					<div class="collapse navbar-collapse justify-content-end" id="navbarNav">
						<ul class="navbar-nav">
							<li class="nav-item">
								<a class="nav-link active" href="#rooms">Szobák</a>
							</li>
							<li class="nav-item">
								<a class="nav-link" href="#reservations">Foglalások</a>
							</li>
							<li class="nav-item">
								<a class="nav-link" href="#reservation">Új foglalás</a>
							</li>
						</ul>
					</div>
				</div>
			</nav>
		</div>

		<div class="p-5 slider">
			<div class="container text-white">
				<p class="smallText"><i class="bi bi-brightness-high-fill"></i> Recepciós munkafelület</p>
				<h2>Minden foglalás.<br> <span>Egy helyen.</span></h2>
				<p class="w-50">Tekintse át a szobák állapotát, kezelje a vendégek foglalásait gyorsan, és magabiztosan</p>
			</div>
		</div>
	</header>
	<main class="my-5">
		<div class="container" id="rooms">
			<h2>Szobák elérhetősége</h2>
			<p>Válasszon időszakot a pontos foglaltság megtekintéshez</p>
			<Rooms />
		</div>

		<div class="container my-5" id="reservation">
			<ReservationForm />
		</div>

		<div class="container mt-5" id="reservations">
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
	background-color: #06402B;
	color: #fff;
}

.navBackground, nav{
	background-color: #06402B !important;
}

nav a{
	color: #fff !important
}

nav button{
	background-color: #2E6F40;
}

.slider {
	background: linear-gradient(180deg, #06402B 0%, #0b5a3c 100%);
}

.slider h2 {
	font-size: 3rem;
	font-weight: 700;
}

.slider h2 span {
	color: #ffa500;
	font-style: italic;
}

.smallText {
	color: #ffa500;
	text-transform: uppercase;
	font-size: 15px;
	letter-spacing: 1px;
}

@media (max-width: 767.98px) {
	.slider p.w-50 {
		width: 100% !important;
	}
}
</style>