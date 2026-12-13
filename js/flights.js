"use strict";

/*
Ф-ция addFlight(flightNumber, destination, departureTime, capacity) - добавляет новый рейс с указанными параметрами.
capacity - пассажировместимость

Ф-ция cancelFlight(flightNumber) - отменяет рейс с указанным номером.
Ф-ция registerPassenger(flightNumber, passengerName) - регистрирует пассажира на рейс с указанным номером.
Ф-ция findFlightByNumber(flightNumber) - ищет рейс по номеру и выводит его информацию.
Ф-ция showAllFlights() - выводит список всех рейсов.
Ф-ция showFlightPassengers(flightNumber) - выводит список пассажиров на рейсе с указанным номером.

*/

const AllFlights = [];

function findFlightByNumber(flightNumber) {
    let flight;
    for (let i = 0; i < AllFlights.length; i++) {
        if (AllFlights[i]["flightNumber"] === flightNumber) flight = AllFlights[i]
    }

    if (flight["state"] === "DECLINE") console.log(`Flight #${flightNumber} is not exists`)
    else {
        console.log(`Flight #${flightNumber} Details:\n`)

        for (let item in flight) {
            console.log(`\t${item}: ${flight[item]}`)
        }
    }

    return flight
}

function addFlight(flightNumber, destination, departureTime, capacity) {
    let new_flight = {
        "flightNumber": flightNumber,
        "destination": destination,
        "departureTime": departureTime,
        "capacity": capacity,
        "state": "NEW",
        "reg_passengers": []
    };
    AllFlights.push(new_flight)
}

function cancelFlight(flightNumber) {
    let flight = findFlightByNumber(flightNumber)
    flight["state"] = "DECLINE"
}

function registerPassenger(flightNumber, passengerName) {
    let flight = findFlightByNumber(flightNumber)
    flight["state"] = "ACTIVE"
    flight["reg_passengers"].push(passengerName)
}

function showAllFlights() {
    console.log(`Flights List\n`)

    for (let i = 0; i < AllFlights.length; i++) {
        console.log(`\t${AllFlights[i]["flightNumber"]}`)
    }
}

function showFlightPassengers(flightNumber) {
    let flight = findFlightByNumber(flightNumber)
    let flight_passengers = flight["reg_passengers"]
    console.log(`Flight #${flightNumber} Passengers:\n`)

    for (let i = 0; i < AllFlights.length; i++) {
        console.log(`\t${flight_passengers}`)
    }

}

addFlight(772201, "New York", "01:00 AM UTC", 320)
addFlight(771701, "Tokyo", "11:00 AM UTC", 120)
addFlight(668932, "Moscow", "01:30 PM UTC", 200)
addFlight(954256, "Berlin", "08:00 PM UTC", 160)

cancelFlight(954256)

registerPassenger(771701, "Jane Doe")
registerPassenger(771701, "John Smith")
registerPassenger(771701, "Irine Black")

//findFlightByNumber(772201)
//findFlightByNumber(668932)

showAllFlights()

showFlightPassengers(771701)