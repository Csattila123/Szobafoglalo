<script setup>

</script>

<template>
    <div class="d-flex flex-wrap justify-content-between mb-4">
        <p>Érkezési dátum szerint rendezve.</p>
        <input type="text" class="form-control w-50" placeholder="Keresés vendégnév alapján">
    </div>

    <div>
        <table class="table">
            <thead>
                <tr>
                    <th scope="col">Azonosító</th>
                    <th scope="col">Vendég</th>
                    <th scope="col">Szoba</th>
                    <th scope="col">Időszak</th>
                    <th scope="col">Fő</th>
                    <th scope="col">Műveletek</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <th scope="row">#1001</th>
                    <td>Kovács Anna</td>
                    <td>101</td>
                    <td>2026.dec.2 -> 2026.dec.5</td>
                    <td>1</td>
                    <td class="d-flex">
                        <i class="bi bi-pencil"></i>
                        <i class="bi bi-trash"></i>
                    </td>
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
