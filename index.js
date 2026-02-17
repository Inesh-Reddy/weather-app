console.log("Weather App");
// Task 1: Select all the required elements from the DOM
// and store them in variables.
// Task 2: Create a function fetchData that will fetch the data
// from the weather API.
// Task 3: Create a function search that will take
// the input value from the form and call the fetchData function.
// Task 4: Add an event listener to the form that
// will call the search function when the form is submitted.
// Task 5: Create a function updateDOM that will update
// the DOM with the fetched data.
// Task 6: Call the fetchData function with a default city name.

const temperatureField = document.querySelector(".temp");
const cityField = document.querySelector(".city");
const timeField = document.querySelector(".localtime");
const conditionField = document.querySelector(".weather_condition span");
const conditionIcon = document.querySelector(".weather_condition img");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

const formatTime = (locationTime) => {
  const [date, time] = locationTime.split(" ");
  console.log(`Date: ${date}, Time: ${time}`);
  const day = getDay(date);
  return `${time} ${day} ${date}`;
};

const getDay = (date) => {
  const day = new Date(date).getDay();
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  return days[day];
};

function updateDOM(data) {
  const { location, current } = data;
  temperatureField.textContent = `${current.temp_c}°C`;
  cityField.textContent = location.name;
  timeField.textContent = formatTime(location.localtime);
  conditionField.textContent = current.condition.text;
  conditionIcon.src = `https:${current.condition.icon}`;
  conditionIcon.alt = current.condition.text;
}
const fetchData = async (data) => {
  const url = `https://api.weatherapi.com/v1/current.json?key=d19009dc091c46f38f173759252703&q=${data}&aqi=yes
`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      return `Unable to fetch data!!`;
    }
    const result = await response.json();
    updateDOM(result);
    return result;
  } catch (error) {
    return `error message: ${error}`;
  }
};

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const city = searchInput.value.trim();
  if (city === "") {
    alert("Please enter a city name");
    return;
  }
  fetchData(city);
  searchInput.value = "";
});

fetchData("Hyderabad")
  .then((data) => console.log(data))
  .catch((err) => console.error(err.message));
