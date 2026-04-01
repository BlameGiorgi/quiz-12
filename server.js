const express = require('express')
const app = express()
const port = 3000

app.use(express.json());

let cars = [
    {id: 1, brand: 'Toyota', model: 'Camry', year: 2021, price: 25000, color: 'Black'},
    {id: 2, brand: 'BMW', model: 'M5', year: 2023, price: 105000, color: 'Blue'},
    {id: 3, brand: 'Honda', model: 'Civic', year: 2019, price: 18000, color: 'White'}
];

app.get('/cars', (req, res) => {
    res.status(200).json(cars);

})

app.get('/cars/:id', (req, res) => {
    const car = cars.find(c => c.id === +req.params.id);
    if (!cars) {
        res.status(404).send('მანქანა ამ ID-ით ვერ მოიძებნა');
    }
    res.status(200).json(car);
})

app.post('/cars', (req, res) => {
    const { price, color, brand, model, year } = req.body;

    const newcar = {
        id: cars.length + 1, brand, model, year, color, price};
    cars.push(newcar);
    res.status(201).json(newcar)
})

app.delete('/cars/:id', (req, res) => {
    const carsId = Number(req.params.id);

    const car = cars.findIndex(c => c.id === carsId);
    if (car === -1 ) {
        return res.status(404).json("car not found");
    }
    cars = cars.filter(c => c.id !== carsId);
    res.status(200).json({
        message:'მანქანა წარმატებით გაიყიდა (წაიშალა ბაზიდან)',
        remainingCars: car
    })
})

app.listen(port, () => {
    console.log(`cars API უსმენს პორტს: ${port}`);
});