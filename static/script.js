
const coffeeList = document.getElementById("coffee-list");

const API_URL = "https://coffee-rating-application-x38l.onrender.com";

const coffeeIcons = {
    "Cappuccino": "☕",
    "Latte": "🥛",
    "Espresso": "☕",
    "Mocha": "🍫",
    "Americano": "🫘"
};

async function loadCoffees() {
    try {
        const response = await fetch(`${API_URL}/items`);

        if (!response.ok) {
            throw new Error("Unable to load coffee items");
        }

        const coffees = await response.json();
        displayCoffees(coffees);

    } catch (error) {
        coffeeList.innerHTML =
            "<p>Unable to load coffees. Please try again.</p>";
        console.error(error);
    }
}

function displayCoffees(coffees) {
    coffeeList.innerHTML = "";

    const highestVotes = coffees.length
        ? Math.max(...coffees.map(coffee => coffee.votes))
        : 0;

    coffees.forEach(coffee => {
        const isLeader =
            coffee.votes === highestVotes && highestVotes > 0;

        const card = document.createElement("div");
        card.className = "coffee-card";

        if (isLeader) {
            card.classList.add("leader");
        }

        const icon = document.createElement("div");
        icon.className = "coffee-icon";
        icon.textContent = coffeeIcons[coffee.name] || "☕";

        const heading = document.createElement("h3");
        heading.textContent = coffee.name;

        const description = document.createElement("p");
        description.textContent = coffee.description || "";

        const votes = document.createElement("div");
        votes.className = "vote-count";
        votes.textContent = `🗳️ ${coffee.votes} Votes`;

        if (isLeader) {
            const label = document.createElement("span");
            label.className = "leader-label";
            label.textContent = "🏆 Current Leader";
            card.appendChild(label);
        }

        const button = document.createElement("button");
        button.className = "vote-btn";
        button.textContent = "Vote Now";

        button.addEventListener("click", async () => {
            button.disabled = true;
            button.textContent = "Voting...";

            try {
                const response = await fetch(
                    `${API_URL}/items/${coffee.id}/vote`,
                    { method: "POST" }
                );

                if (!response.ok) {
                    throw new Error("Voting failed");
                }

                await loadCoffees();

            } catch (error) {
                alert("Unable to submit your vote. Please try again.");
                console.error(error);
                button.disabled = false;
                button.textContent = "Vote Now";
            }
        });

        card.appendChild(icon);
        card.appendChild(heading);
        card.appendChild(description);
        card.appendChild(votes);
        card.appendChild(button);

        coffeeList.appendChild(card);
    });
}

loadCoffees();
