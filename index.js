/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
const inputEl = document.querySelector("#input-field")
const convertBtn = document.querySelector("#convert-btn")
const lengthEl = document.querySelector("#length-el")
const volumeEl = document.querySelector("#volume-el")
const massEl = document.querySelector("#mass-el")

convertBtn.addEventListener('click', function(){
    
    let inputVal = inputEl.value
    
    lengthEl.innerHTML = `${inputVal} meters = ${(inputVal * 3.281).toFixed(3)} feet | ${inputVal} feet = ${(inputVal / 3.281).toFixed(3)} meters `

    volumeEl.innerHTML = `${inputVal} litres = ${(inputVal * 0.264).toFixed(3)} gallons | ${inputVal} gallons = ${(inputVal / 0.264).toFixed(3)} litres `

    massEl.innerHTML = `${inputVal} kilograms = ${(inputVal * 2.204).toFixed(3)} pounds | ${inputVal} pounds = ${(inputVal / 2.204).toFixed(3)} kilograms `
})