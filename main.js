
// ========================================
// GYANVI DIGITAL - CITY PAGES SYSTEM
// ========================================

// All 30 Service Cities

const cities = [
    "Gorakhpur",
    "Lucknow",
    "Varanasi",
    "Kanpur",
    "Prayagraj",
    "Ayodhya",
    "Agra",
    "Noida",
    "Ghaziabad",
    "Meerut",
    "Bareilly",
    "Jhansi",
    "Mathura",
    "Moradabad",
    "Etawah",
    "Deoria",
    "Kushinagar",
    "Maharajganj",
    "Basti",
    "Siddharthnagar",
    "Azamgarh",
    "Mau",
    "Ballia",
    "Ghazipur",
    "Jaunpur",
    "Sultanpur",
    "Gonda",
    "Aligarh",
    "Saharanpur",
    "Fatehpur"
];


// Get HTML Elements

const cityGrid = document.getElementById("cityGrid");
const citySearch = document.getElementById("citySearch");
const noCity = document.getElementById("noCity");


// Convert City Name into URL Slug

function createSlug(city) {

    return city
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-");

}


// Display City Cards

function displayCities(cityList) {

    if (!cityGrid) return;

    cityGrid.innerHTML = "";

    if (cityList.length === 0) {

        if (noCity) {
            noCity.hidden = false;
        }

        return;

    }

    if (noCity) {
        noCity.hidden = true;
    }


    cityList.forEach(city => {

        const slug = createSlug(city);

        const card = document.createElement("a");

        card.className = "city-card";

        card.href = `cities/${slug}.html`;

        const heading = document.createElement("h3");
        heading.textContent = city;

        const description = document.createElement("p");
        description.textContent =
            `Explore digital marketing and web development services in ${city}.`;

        const linkText = document.createElement("span");
        linkText.textContent = "Explore Services →";

        card.appendChild(heading);
        card.appendChild(description);
        card.appendChild(linkText);

        cityGrid.appendChild(card);

    });

}


// City Search Function

if (citySearch) {

    citySearch.addEventListener("input", function () {

        const searchValue = this.value
            .toLowerCase()
            .trim();

        const filteredCities = cities.filter(city =>
            city.toLowerCase().includes(searchValue)
        );

        displayCities(filteredCities);

    });

}


// Load All Cities on Page Load

displayCities(cities);


// Console Message

console.log("Gyanvi Digital City System Loaded Successfully!");
console.log("Total Cities:", cities.length);
