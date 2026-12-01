
// FitTrack Dashboard - API Integration

const USER_ID = 1;

let weightChart = null;

// Fetch data from Flask API

async function fetchData(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }

    return await response.json();
}

// Update dashboard values

function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}

// Format dates

function formatDate(date) {
    return new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC"
    });
}

// Load Workout Data

async function loadWorkouts() {
    const workouts = await fetchData(
        `/api/workouts/${USER_ID}`
    );

    const totalCalories = workouts.reduce(
        (sum, workout) =>
            sum + Number(workout.calories_burned || 0),
        0
    );

    const totalMinutes = workouts.reduce(
        (sum, workout) =>
            sum + Number(workout.duration_minutes || 0),
        0
    );

    setText("total-workouts", workouts.length);
    setText("calories-burned", `${totalCalories} kcal`);
    setText("training-time", `${totalMinutes} min`);

    const table = document.getElementById("workout-table");

    if (!table) return;

    const tableBody = table.tagName === "TABLE"
        ? table.tBodies[0] || table.createTBody()
        : table;

    tableBody.innerHTML = "";

    const sortedWorkouts = [...workouts].sort(
        (a, b) => new Date(b.workout_date)
            - new Date(a.workout_date)
    );

    sortedWorkouts.forEach(workout => {
        const row = document.createElement("tr");

        const values = [
            workout.workout_name,
            formatDate(workout.workout_date),
            `${workout.duration_minutes || 0} min`,
            `${workout.calories_burned || 0} kcal`
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });
        const actionsCell = document.createElement("td");

        actionsCell.innerHTML = `
            <button class="edit-btn"
                onclick="editWorkout(${workout.workout_id})">
                Edit
            </button>

            <button class="delete-btn"
                onclick="deleteWorkout(${workout.workout_id})">
                Delete
            </button>
`;

row.appendChild(actionsCell);
        tableBody.appendChild(row);
    });
}

// Load Body Progress

async function loadBodyProgress() {
    const progress = await fetchData(
        `/api/body-progress/${USER_ID}`
    );

    renderProgressTable(progress);
    if (progress.length === 0) {
        if (weightChart) { weightChart.destroy(); weightChart = null; }
        setText("current-weight", "No data");
        return;
    }

    progress.sort(
        (a, b) => new Date(a.record_date)
            - new Date(b.record_date)
    );

    const latest = progress[progress.length - 1];

    setText(
        "current-weight",
        `${Number(latest.weight_kg).toFixed(1)} kg`
    );

    const labels = progress.map(
        item => formatDate(item.record_date)
    );

    const weights = progress.map(
        item => Number(item.weight_kg)
    );

    const canvas = document.getElementById("weightChart");

    if (!canvas || typeof Chart === "undefined") return;

    if (weightChart) {
        weightChart.destroy();
    }

    weightChart = new Chart(canvas, {
        type: "line",

        data: {
            labels: labels,

            datasets: [{
                label: "Body Weight (kg)",
                data: weights,
                borderColor: "#22c55e",
                backgroundColor: "rgba(34, 197, 94, 0.12)",
                borderWidth: 3,
                pointRadius: 5,
                pointBackgroundColor: "#22c55e",
                tension: 0.3,
                fill: true
            }]
        },

        options: {
            responsive: true,

            plugins: {
                legend: {
                    labels: {
                        color: "#f1f5f9"
                    }
                }
            },

            scales: {
                x: {
                    ticks: {
                        color: "#94a3b8"
                    },
                    grid: {
                        color: "#334155"
                    }
                },

                y: {
                    ticks: {
                        color: "#94a3b8"
                    },
                    grid: {
                        color: "#334155"
                    }
                }
            }
        }
    });
}

// Load Nutrition Data

async function loadNutrition() {
    const nutrition = await fetchData(
        `/api/nutrition/${USER_ID}`
    );

    const totals = nutrition.reduce(
        (sum, item) => ({
            calories: sum.calories +
                Number(item.total_calories || 0),

            protein: sum.protein +
                Number(item.total_protein || 0),

            carbs: sum.carbs +
                Number(item.total_carbs || 0),

            fat: sum.fat +
                Number(item.total_fat || 0)
        }),

        {
            calories: 0,
            protein: 0,
            carbs: 0,
            fat: 0
        }
    );

    setText(
        "nutrition-calories",
        `${totals.calories.toFixed(0)} kcal`
    );

    setText(
        "total-protein",
        `${totals.protein.toFixed(1)} g`
    );

    setText(
        "total-carbs",
        `${totals.carbs.toFixed(1)} g`
    );

    setText(
        "total-fat",
        `${totals.fat.toFixed(1)} g`
    );
}

// Load Exercise Library

async function loadExercises() {
    const exercises = await fetchData("/api/exercises");

    const container = document.getElementById("exercise-list");

    if (!container) return;

    container.innerHTML = "";

    exercises.forEach(exercise => {
        const card = document.createElement("div");

        card.className = "exercise-card";

        const heading = document.createElement("h3");
        heading.textContent = exercise.exercise_name;

        card.appendChild(heading);

        const details = [
            `Muscle Group: ${exercise.muscle_group}`,
            `Equipment: ${exercise.equipment}`,
            `Type: ${exercise.exercise_type}`,
            exercise.description
        ];

        details.forEach(detail => {
            const paragraph = document.createElement("p");
            paragraph.textContent = detail || "";
            card.appendChild(paragraph);
        });

        container.appendChild(card);
    });
}

// Sidebar Navigation

function setupNavigation() {
    const links = document.querySelectorAll(".sidebar nav a");

    links.forEach(link => {
        link.addEventListener("click", () => {
            links.forEach(item =>
                item.classList.remove("active")
            );

            link.classList.add("active");
        });
    });
}

// Initialize Dashboard

async function loadDashboard() {
    const results = await Promise.allSettled([
        loadWorkouts(),
        loadBodyProgress(),
        loadNutrition(),
        loadExercises()
    ]);

    results.forEach(result => {
        if (result.status === "rejected") {
            console.error(result.reason);
        }
    });

    console.log("FitTrack dashboard loading completed");
}

// Run when page loads

document.addEventListener("DOMContentLoaded", () => {
    setupNavigation();
    loadDashboard();
});
// Add Workout Modal Functionality

const workoutModal = document.getElementById("workout-modal");

const addWorkoutBtn = document.getElementById("add-workout-btn");

const cancelWorkoutBtn = document.getElementById("cancel-workout");

// Open workout popup
addWorkoutBtn.addEventListener("click", function () {
    
    document.getElementById("workout-form").reset();

    document.getElementById("workout-id").value = "";

    document.getElementById("workout-modal-title").textContent =
        "Add New Workout";

    workoutModal.showModal();
});

// Close workout popup
cancelWorkoutBtn.addEventListener("click", function () {
    workoutModal.close();
});

// Save new workout to database

document.getElementById("workout-form")
    .addEventListener("submit", async function (event) {

        event.preventDefault();

        const workoutData = {
            user_id: USER_ID,
            workout_name: document.getElementById("workout-name").value,
            workout_date: document.getElementById("workout-date").value,
            duration_minutes: Number(document.getElementById("workout-duration").value),
            calories_burned: Number(document.getElementById("workout-calories").value),
            notes: document.getElementById("workout-notes").value
        };

        try {
            const workoutId = document.getElementById("workout-id").value;

            const url = workoutId
                ? `/api/workouts/${workoutId}`
                : "/api/workouts";

            const method = workoutId ? "PUT" : "POST";

            const response = await fetch(url, {
            method: method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(workoutData)
            });

            if (!response.ok) {
                throw new Error("Failed to save workout");
            }

            alert(
            workoutId
                ? "Workout updated successfully!"
                : "Workout added successfully!"
            );

            document.getElementById("workout-form").reset();

            document.getElementById("workout-modal").close();

            window.location.reload();

        } catch (error) {
            console.error(error);
            alert("Error saving workout. Please try again.");
        }
    });
    // Delete Workout Function

async function deleteWorkout(workoutId) {

    if (!workoutId) {
        alert("Workout ID is missing.");
        return;
    }

    const confirmed = confirm(
        "Are you sure you want to delete this workout?"
    );

    if (!confirmed) {
        return;
    }

    try {

        const response = await fetch(
            `/api/workouts/${workoutId}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to delete workout");
        }

        alert("Workout deleted successfully!");

        await loadWorkouts();

    } catch (error) {

        console.error(error);
        alert("Unable to delete workout.");

    }
}
// Edit existing workout
async function editWorkout(workoutId) {

    try {
        const workouts = await fetchData(
            `/api/workouts/${USER_ID}`
        );

        const workout = workouts.find(
            item => Number(item.workout_id) === Number(workoutId)
        );

        if (!workout) {
            alert("Workout not found.");
            return;
        }

        document.getElementById("workout-id").value =
            workout.workout_id;

        document.getElementById("workout-name").value =
            workout.workout_name;

        document.getElementById("workout-date").value =
            new Date(workout.workout_date)
                .toISOString().split("T")[0];

        document.getElementById("workout-duration").value =
            workout.duration_minutes;

        document.getElementById("workout-calories").value =
            workout.calories_burned;

        document.getElementById("workout-notes").value =
            workout.notes || "";

        document.getElementById("workout-modal-title").textContent =
            "Edit Workout";

        workoutModal.showModal();

    } catch (error) {
        console.error(error);
        alert("Unable to load workout details.");
    }
}

// Add Food Modal Functionality

const foodModal = document.getElementById("food-modal");

const addFoodBtn = document.getElementById("add-food-btn");

const cancelFoodBtn = document.getElementById("cancel-food");

// Open food popup
addFoodBtn.addEventListener("click", function () {

    document.getElementById("food-form").reset();

    document.getElementById("food-id").value = "";

    document.getElementById("food-modal-title").textContent =
        "Add New Food";

    foodModal.showModal();
});

// Close food popup
cancelFoodBtn.addEventListener("click", function () {

    foodModal.close();

});
// Save food and food log to database

document.getElementById("food-form")
    .addEventListener("submit", async function (event) {

    event.preventDefault();

    const foodData = {
        food_name: document.getElementById("food-name").value,
        serving_size_g: Number(document.getElementById("food-serving").value),
        calories: Number(document.getElementById("food-calories").value),
        protein_g: Number(document.getElementById("food-protein").value),
        carbs_g: Number(document.getElementById("food-carbs").value),
        fat_g: Number(document.getElementById("food-fat").value),
        category: document.getElementById("food-category").value
    };

    try {

        const foodResponse = await fetch("/api/foods", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(foodData)
        });

        if (!foodResponse.ok) {
            throw new Error("Failed to save food");
        }

        const savedFood = await foodResponse.json();

        const logData = {
            user_id: USER_ID,
            food_id: savedFood.food_id,
            quantity_g: Number(document.getElementById("food-quantity").value),
            meal_type: document.getElementById("food-meal-type").value,
            log_date: document.getElementById("food-date").value
        };

        const logResponse = await fetch("/api/food-logs", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(logData)
        });

        if (!logResponse.ok) {
            throw new Error("Food saved, but food log failed");
        }

        alert("Food added successfully!");

        foodModal.close();

        await loadDashboard();

        await loadFoodHistory();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
});
// Load Food History
async function loadFoodHistory() {
    try {
        const response = await fetch(
            `/api/food-history/${USER_ID}`
        );

        if (!response.ok) {
            throw new Error("Unable to load food history");
        }

        const foods = await response.json();

        const table = document.getElementById(
            "food-history-table"
        );

        table.innerHTML = "";

        foods.forEach(food => {
            const row = document.createElement("tr");

            const values = [
                food.food_name,
                new Date(food.log_date).toLocaleDateString(
                    "en-US", { timeZone: "UTC" }
                ),
                food.meal_type,
                Number(food.quantity_g).toFixed(0),
                Number(food.calories).toFixed(2),
                Number(food.protein).toFixed(2),
                Number(food.carbs).toFixed(2),
                Number(food.fat).toFixed(2)
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

             const actionCell = document.createElement("td");

            actionCell.innerHTML = `
                <button class="edit-btn"
                    onclick="editFoodLog(${food.log_id})">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteFoodLog(${food.log_id})">
                    Delete
                </button>
            `;

            row.appendChild(actionCell);
            table.appendChild(row);
        });

    } catch (error) {
        console.error("Food history error:", error);
    }
}

loadFoodHistory();
async function deleteFoodLog(logId) {
    if (!confirm("Are you sure you want to delete this food record?")) {
        return;
    }

    try {
        const response = await fetch(`/api/food-logs/${logId}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete food");
        }

        alert("Food deleted successfully!");

        window.location.reload();

    } catch (error) {
        console.error("Delete food error:", error);
        alert("Unable to delete food record.");
    }
}async function editFoodLog(logId) {
    try {
        const response = await fetch("/api/food-history/1");

        if (!response.ok) {
            throw new Error("Unable to load food history");
        }

        const foods = await response.json();

        const food = foods.find(
            item => Number(item.log_id) === Number(logId)
        );

        if (!food) {
            alert("Food record not found");
            return;
        }

        document.getElementById("edit-log-id").value =
            food.log_id;

        document.getElementById("edit-food-id").value =
            food.food_id;

        document.getElementById("edit-food-name").value =
            food.food_name;

        document.getElementById("edit-food-quantity").value =
            food.quantity_g;

        document.getElementById("edit-food-meal-type").value =
            food.meal_type;

        document.getElementById("edit-food-date").value =
            new Date(food.log_date).toISOString().split("T")[0];

        document.getElementById("edit-food-modal").showModal();

    } catch (error) {
        console.error("Edit food error:", error);
        alert("Unable to load food details");
    }
}

document.getElementById("cancel-edit-food")
    .addEventListener("click", function () {
        document.getElementById("edit-food-modal").close();
    });document.getElementById("edit-food-form")
    .addEventListener("submit", async function (event) {

        event.preventDefault();

        const logId = document.getElementById(
            "edit-log-id"
        ).value;

        const updatedFood = {
            food_id: Number(document.getElementById(
                "edit-food-id"
            ).value),

            quantity_g: Number(document.getElementById(
                "edit-food-quantity"
            ).value),

            meal_type: document.getElementById(
                "edit-food-meal-type"
            ).value,

            log_date: document.getElementById(
                "edit-food-date"
            ).value
        };

        try {
            const response = await fetch(
                `/api/food-logs/${logId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(updatedFood)
                }
            );

            if (!response.ok) {
                throw new Error("Food update failed");
            }

            document.getElementById(
                "edit-food-modal"
            ).close();

            alert("Food updated successfully!");

            window.location.reload();

        } catch (error) {
            console.error("Update food error:", error);
            alert("Unable to update food");
        }
    });
// Body progress management
const progressModal = document.getElementById("progress-modal");
const progressForm = document.getElementById("progress-form");
const progressFields = ["weight_kg", "body_fat_percentage", "chest_cm", "waist_cm", "arms_cm"];
let progressRecords = [];
function renderProgressTable(records) {
    progressRecords = records;
    const table = document.getElementById("progress-table");
    table.replaceChildren();
    if (!records.length) {
        const cell = table.insertRow().insertCell();
        cell.colSpan = 8;
        cell.textContent = "No body progress records yet.";
    }
    [...records].reverse().forEach(record => {
        const row = table.insertRow();
        [formatDate(record.record_date), ...progressFields.map(key => record[key] == null ? "—" : Number(record[key]).toFixed(2)), record.notes || "—"].forEach(value => {
            row.insertCell().textContent = value;
        });
        const actions = row.insertCell();
        [["Edit", "edit-btn", () => openProgress(record)], ["Delete", "delete-btn", () => deleteProgress(record.progress_id)]].forEach(([label, css, handler]) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = css;
            button.textContent = label;
            button.addEventListener("click", handler);
            actions.append(button, " ");
        });
    });
}
function openProgress(record = null) {
    progressForm.reset();
    document.getElementById("progress-id").value = record?.progress_id ?? "";
    document.getElementById("progress-title").textContent = record ? "Edit Body Progress" : "Add Body Progress";
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    document.getElementById("progress-record_date").value = record ? new Date(record.record_date).toISOString().slice(0,10) : localDate;
    progressFields.forEach(key => document.getElementById(`progress-${key}`).value = record?.[key] ?? "");
    document.getElementById("progress-notes").value = record?.notes ?? "";
    progressModal.showModal();
}
document.getElementById("add-progress-btn").addEventListener("click", () => openProgress());
document.getElementById("cancel-progress").addEventListener("click", () => progressModal.close());
progressForm.addEventListener("submit", async event => {
    event.preventDefault();
    const id = document.getElementById("progress-id").value;
    const data = {user_id: USER_ID, record_date: document.getElementById("progress-record_date").value, notes: document.getElementById("progress-notes").value};
    progressFields.forEach(key => {
        const value = document.getElementById(`progress-${key}`).value;
        data[key] = value === "" ? null : Number(value);
    });
    const button = progressForm.querySelector('[type="submit"]');
    button.disabled = true;
    try {
        const response = await fetch(id ? `/api/body-progress/${id}` : "/api/body-progress", {method: id ? "PUT" : "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(data)});
        if (!response.ok) throw new Error(`Save failed (${response.status})`);
        progressModal.close();
        await loadBodyProgress();
    } catch (error) { alert(error.message); } finally { button.disabled = false; }
});
async function deleteProgress(id) {
    if (!confirm("Delete this body progress record?")) return;
    try {
        const response = await fetch(`/api/body-progress/${id}`, {method: "DELETE"});
        if (!response.ok) throw new Error(`Delete failed (${response.status})`);
        await loadBodyProgress();
    } catch (error) { alert(error.message); }
}
