async function gettemp() {
  const city = document.getElementById("city").value;
  const apikey = "26b05fc0bc705888fbed5af09a07cc7b";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apikey}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found or API error");
    }

    const data = await response.json();

    document.getElementById("result").innerHTML =
      `Temperature in ${city}: ${data.main.temp} °C`;
  } catch (error) {
    document.getElementById("result").innerHTML = error.message;
  }
}
