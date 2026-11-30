export default class Room {
    #number;
    #type;
    #capacity;
    #pricePerNight;

    constructor(number, type, capacity, pricePerNight) {
        this.setNumber(number);
        this.setType(type);
        this.setCapacity(capacity);
        this.setPricePerNight(pricePerNight);

        this.setNumber = this.setNumber.bind(this);
        this.setType = this.setType.bind(this);
        this.setCapacity = this.setCapacity.bind(this);
        this.setPricePerNight = this.setPricePerNight.bind(this);
        this.getNumber = this.getNumber.bind(this);
        this.getType = this.getType.bind(this);
        this.getCapacity = this.getCapacity.bind(this);
        this.getPricePerNight = this.getPricePerNight.bind(this);
    }

    setNumber(number) {
        this.#number = number;
    }

    setType(type) {
        this.#type = type;
    }

    setCapacity(capacity) {
        this.#capacity = capacity;
    }

    setPricePerNight(pricePerNight) {
        this.#pricePerNight = pricePerNight;
    }

    getNumber() {
        return this.#number;
    }

    getType() {
        return this.#type;
    }

    getCapacity() {
        return this.#capacity;
    }

    getPricePerNight() {
        return this.#pricePerNight;
    }
}