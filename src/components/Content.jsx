import React, { useState } from "react";

const locations = [
    { name: "Auto centar Gavrić", city: "Novi Sad", address: "Gaudijeva 13" },
    { name: "Auto centar Ivković", city: "Novi Sad", address: "Mihaila Pupina 2" },
    { name: "Auto centar Klisa", city: "Novi Sad", address: "Ilije Birčanina 23" },
    { name: "Auto Centar Liman", city: "Novi Sad", address: "Pabla Pikasa 3" }
];

const cars = [
    {
        id: "dream",
        model: { code: "dream", name: "Dream Car" },
        image: "https://i.ibb.co/v4TJT978/blue-car.png",
        engines: ["dizel", "benzin", "hibrid"],
        defaultEngine: "benzin",
        colorHex: "#4776ba",
        finish: "sjajna",
        price: { fromEUR: 7899, toEUR: 43799 }
    },
    {
        id: "nido",
        model: { code: "nido", name: "Nidorino" },
        image: "https://i.ibb.co/tPJPSQK6/renault1.png",
        engines: ["dizel", "benzin", "hibrid"],
        defaultEngine: "dizel",
        colorHex: "#9aa0a6",
        finish: "sjajna",
        price: { fromEUR: 40639, toEUR: 58927 }
    },
    {
        id: "bulba",
        model: { code: "bulba", name: "Bulbasaur" },
        image: "https://i.ibb.co/hFqJfRNr/renault2.png",
        engines: ["dizel", "benzin", "hibrid"],
        defaultEngine: "hibrid",
        colorHex: "#b3b3b3",
        finish: "mat",
        price: { fromEUR: 27629, toEUR: 40062 }
    },
    {
        id: "mar",
        model: { code: "mar", name: "Mareep" },
        image: "https://i.ibb.co/gLwnYZqs/renault3.png",
        engines: ["benzin", "hibrid"],
        defaultEngine: "benzin",
        colorHex: "#c0392b",
        finish: "sjajna",
        price: { fromEUR: 3679, toEUR: 5335 }
    },
    {
        id: "char",
        model: { code: "char", name: "Charizard" },
        image: "https://i.ibb.co/vvKK2s4K/renault4.png",
        engines: ["dizel", "benzin", "hibrid"],
        defaultEngine: "benzin",
        colorHex: "#2c3e50",
        finish: "mat",
        price: { fromEUR: 22199, toEUR: 32189 }
    }
];

const Locations = () => {
    return (
        <div className="locations">
            <h3>Prodajne lokacije</h3>
            <div className="location-cards">
                {locations.map((l, i) => (
                    <div key={i} className="l-card">
                        <h2>{l.name}</h2>
                        <p>Adresa: <span id="location-address">{l.address}, {l.city}</span></p>
                    </div>
                ))}
            </div>
        </div>
    )
}

const Cars = () => {
    const [selectedCar, setSelectedCar] = useState(null);
    const handleCarClick = (car) => {
        setSelectedCar(car);
    }
    return (
        <div className="cars">
            <div className="car-info-div">
                {selectedCar &&
                    <div className="car-info">
                        <img src={selectedCar.image} alt="" />
                        <div className="car-desc">
                            <div className="first-row">
                                <h4>Izračunaj cenu svog auta iz snova</h4>
                                <p>Model automobila:<br/>{selectedCar.model.name}</p>
                                <p className="car-color">Boja automobila:
                                    <span
                                        style={{
                                            display: 'inline-block',
                                            width: '16px',
                                            height: '16px',
                                            backgroundColor: selectedCar.colorHex,
                                            border: '2px solid #757575ff'
                                        }}
                                    ></span> {selectedCar.colorHex}</p>
                                <p>Opseg cene:<br/>{selectedCar.price.fromEUR}€ - {selectedCar.price.toEUR}€</p>
                            </div>
                            <div className="second-row">
                                <p>Počevši od {selectedCar.price.fromEUR}€</p>
                                <p>Tip motora:<br/>{selectedCar.defaultEngine}</p>
                                <p>Tip boje automobila:<br/>{selectedCar.finish}</p>
                                <p>Kontakt mejl:<br/>primer@email.com
                                </p>
                            </div>
                        </div>
                    </div>}
            </div>
            <div className="cars-cards">
                {cars.map(c => (
                    <div key={c.id} onClick={() => handleCarClick(c)} className={`c-card ${selectedCar?.id === c.id ? 'selected' : ''}`}>
                        <img src={c.image} alt="" />
                        <div className="card-price">
                            <p>Već od</p>
                            <p>{c.price.fromEUR}€</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

const Content = () => {
    return (
        <div className="content">
            <Locations />
            <Cars />
        </div>
    )
}

export default Content;