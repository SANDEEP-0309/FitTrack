from flask import Flask, jsonify, request, render_template
from db import get_db_connection

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/foods")
def get_foods():
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute("SELECT * FROM foods")
        foods = cursor.fetchall()
        return jsonify(foods)
    finally:
        cursor.close()
        connection.close()

@app.route("/api/exercises")
def get_exercises():
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute("SELECT * FROM exercises")
        exercises = cursor.fetchall()
        return jsonify(exercises)
    finally:
        cursor.close()
        connection.close()

@app.route("/api/nutrition/<int:user_id>")
def get_nutrition(user_id):
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        query = """
            SELECT
                fl.user_id,
                fl.log_date,
                ROUND(SUM(f.calories * fl.quantity_g /
                    f.serving_size_g), 2) AS total_calories,
                ROUND(SUM(f.protein_g * fl.quantity_g /
                    f.serving_size_g), 2) AS total_protein,
                ROUND(SUM(f.carbs_g * fl.quantity_g /
                    f.serving_size_g), 2) AS total_carbs,
                ROUND(SUM(f.fat_g * fl.quantity_g /
                    f.serving_size_g), 2) AS total_fat
            FROM food_logs fl
            JOIN foods f ON fl.food_id = f.food_id
            WHERE fl.user_id = %s
            GROUP BY fl.user_id, fl.log_date
            ORDER BY fl.log_date DESC
        """

        cursor.execute(query, (user_id,))
        nutrition = cursor.fetchall()
        return jsonify(nutrition)

    finally:
        cursor.close()
        connection.close()    

@app.route("/api/workouts/<int:user_id>")
def get_workouts(user_id):
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        query = """
            SELECT *
            FROM workouts
            WHERE user_id = %s
            ORDER BY workout_date DESC
        """

        cursor.execute(query, (user_id,))
        workouts = cursor.fetchall()
        return jsonify(workouts)

    finally:
        cursor.close()
        connection.close()

@app.route("/api/workout-details/<int:workout_id>")
def get_workout_details(workout_id):
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        query = """
            SELECT
                wd.detail_id,
                wd.workout_id,
                e.exercise_name,
                e.muscle_group,
                e.equipment,
                wd.sets,
                wd.reps,
                wd.weight_kg,
                wd.duration_minutes,
                wd.notes
            FROM workout_details wd
            JOIN exercises e
                ON wd.exercise_id = e.exercise_id
            WHERE wd.workout_id = %s
            ORDER BY wd.detail_id
        """

        cursor.execute(query, (workout_id,))
        details = cursor.fetchall()
        return jsonify(details)

    finally:
        cursor.close()
        connection.close()

@app.route("/api/body-progress/<int:user_id>")
def get_body_progress(user_id):
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        query = """
            SELECT *
            FROM body_progress
            WHERE user_id = %s
            ORDER BY record_date ASC
        """

        cursor.execute(query, (user_id,))
        progress = cursor.fetchall()
        return jsonify(progress)

    finally:
        cursor.close()
        connection.close()
@app.route("/api/foods", methods=["POST"])
def add_food():
    data = request.get_json(silent=True)

    required = [
        "food_name", "serving_size_g", "calories",
        "protein_g", "carbs_g", "fat_g", "category"
    ]

    if not isinstance(data, dict) or any(
        field not in data for field in required
    ):
        return jsonify({"error": "Missing food data"}), 400

    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        query = """
            INSERT INTO foods
            (food_name, serving_size_g, calories,
             protein_g, carbs_g, fat_g, category)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
        """

        values = (
            data["food_name"],
            data["serving_size_g"],
            data["calories"],
            data["protein_g"],
            data["carbs_g"],
            data["fat_g"],
            data["category"]
        )

        cursor.execute(query, values)
        connection.commit()

        return jsonify({
            "message": "Food added successfully",
            "food_id": cursor.lastrowid
        }), 201

    finally:
        cursor.close()
        connection.close()

@app.route("/api/foods/<int:food_id>", methods=["PUT"])
def update_food(food_id):
    data = request.get_json(silent=True)

    required = [
        "food_name", "serving_size_g", "calories",
        "protein_g", "carbs_g", "fat_g", "category"
    ]

    if not isinstance(data, dict) or any(
        field not in data for field in required
    ):
        return jsonify({"error": "Missing food data"}), 400

    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            "SELECT food_id FROM foods WHERE food_id = %s",
            (food_id,)
        )

        if cursor.fetchone() is None:
            return jsonify({"error": "Food not found"}), 404

        query = """
            UPDATE foods
            SET food_name = %s,
                serving_size_g = %s,
                calories = %s,
                protein_g = %s,
                carbs_g = %s,
                fat_g = %s,
                category = %s
            WHERE food_id = %s
        """

        values = (
            data["food_name"],
            data["serving_size_g"],
            data["calories"],
            data["protein_g"],
            data["carbs_g"],
            data["fat_g"],
            data["category"],
            food_id
        )

        cursor.execute(query, values)
        connection.commit()

        return jsonify({
            "message": "Food updated successfully",
            "food_id": food_id
        })

    finally:
        cursor.close()
        connection.close()

@app.route("/api/foods/<int:food_id>", methods=["DELETE"])
def delete_food(food_id):
    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            "SELECT food_id FROM foods WHERE food_id = %s",
            (food_id,)
        )

        if cursor.fetchone() is None:
            return jsonify({"error": "Food not found"}), 404

        cursor.execute(
            "SELECT log_id FROM food_logs WHERE food_id = %s LIMIT 1",
            (food_id,)
        )

        if cursor.fetchone() is not None:
            return jsonify({
                "error": "Cannot delete food used in food logs"
            }), 409

        cursor.execute(
            "DELETE FROM foods WHERE food_id = %s",
            (food_id,)
        )

        connection.commit()

        return jsonify({
            "message": "Food deleted successfully",
            "food_id": food_id
        })

    finally:
        cursor.close()
        connection.close()

@app.route("/api/food-logs", methods=["POST"])
def add_food_log():
    data = request.get_json(silent=True)

    required = [
        "user_id", "food_id", "quantity_g",
        "meal_type", "log_date"
    ]

    if not isinstance(data, dict) or any(
        field not in data for field in required
    ):
        return jsonify({"error": "Missing food log data"}), 400

    quantity = data["quantity_g"]

    if not isinstance(quantity, (int, float)) or quantity <= 0:
        return jsonify({"error": "Invalid quantity"}), 400

    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        query = """
            INSERT INTO food_logs
            (user_id, food_id, quantity_g,
             meal_type, log_date)
            VALUES (%s, %s, %s, %s, %s)
        """

        values = (
            data["user_id"],
            data["food_id"],
            data["quantity_g"],
            data["meal_type"],
            data["log_date"]
        )

        cursor.execute(query, values)
        connection.commit()

        return jsonify({
            "message": "Food log added successfully",
            "log_id": cursor.lastrowid
        }), 201

    finally:
        cursor.close()
        connection.close()

@app.route("/api/food-logs/<int:log_id>", methods=["PUT"])
def update_food_log(log_id):
    data = request.get_json(silent=True)

    required = [
        "food_id", "quantity_g",
        "meal_type", "log_date"
    ]

    if not isinstance(data, dict) or any(
        field not in data for field in required
    ):
        return jsonify({"error": "Missing food log data"}), 400

    quantity = data["quantity_g"]

    if not isinstance(quantity, (int, float)) or quantity <= 0:
        return jsonify({"error": "Invalid quantity"}), 400

    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            "SELECT log_id FROM food_logs WHERE log_id = %s",
            (log_id,)
        )

        if cursor.fetchone() is None:
            return jsonify({"error": "Food log not found"}), 404

        query = """
            UPDATE food_logs
            SET food_id = %s,
                quantity_g = %s,
                meal_type = %s,
                log_date = %s
            WHERE log_id = %s
        """

        values = (
            data["food_id"],
            data["quantity_g"],
            data["meal_type"],
            data["log_date"],
            log_id
        )

        cursor.execute(query, values)
        connection.commit()

        return jsonify({
            "message": "Food log updated successfully",
            "log_id": log_id
        })

    finally:
        cursor.close()
        connection.close()

@app.route("/api/food-logs/<int:log_id>", methods=["DELETE"])
def delete_food_log(log_id):
    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            "DELETE FROM food_logs WHERE log_id = %s",
            (log_id,)
        )

        if cursor.rowcount == 0:
            return jsonify({
                "error": "Food log not found"
            }), 404

        connection.commit()

        return jsonify({
            "message": "Food log deleted successfully",
            "log_id": log_id
        })

    finally:
        cursor.close()
        connection.close()
@app.route("/api/food-history/<int:user_id>", methods=["GET"])
def get_food_history(user_id):
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        query = """
            SELECT
                fl.log_id,
                fl.user_id,
                fl.food_id,
                f.food_name,
                fl.quantity_g,
                fl.meal_type,
                fl.log_date,
                f.serving_size_g,
                f.category,
                ROUND(f.calories * fl.quantity_g /
                    f.serving_size_g, 2) AS calories,
                ROUND(f.protein_g * fl.quantity_g /
                    f.serving_size_g, 2) AS protein,
                ROUND(f.carbs_g * fl.quantity_g /
                    f.serving_size_g, 2) AS carbs,
                ROUND(f.fat_g * fl.quantity_g /
                    f.serving_size_g, 2) AS fat
            FROM food_logs fl
            JOIN foods f ON fl.food_id = f.food_id
            WHERE fl.user_id = %s
            ORDER BY fl.log_date DESC, fl.log_id DESC
        """

        cursor.execute(query, (user_id,))
        food_history = cursor.fetchall()

        return jsonify(food_history)

    finally:
        cursor.close()
        connection.close()
@app.route("/api/workouts", methods=["POST"])
def add_workout():
    data = request.get_json()

    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        query = """
            INSERT INTO workouts
            (user_id, workout_name, workout_date,
             duration_minutes, calories_burned, notes)
            VALUES (%s, %s, %s, %s, %s, %s)
        """

        values = (
            data["user_id"],
            data["workout_name"],
            data["workout_date"],
            data["duration_minutes"],
            data["calories_burned"],
            data["notes"]
        )

        cursor.execute(query, values)
        connection.commit()

        return jsonify({
            "message": "Workout added successfully",
            "workout_id": cursor.lastrowid
        }), 201

    finally:
        cursor.close()
        connection.close()
@app.route("/api/workouts/<int:workout_id>", methods=["PUT"])
def update_workout(workout_id):
    data = request.get_json()

    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            "SELECT workout_id FROM workouts WHERE workout_id = %s",
            (workout_id,)
        )

        if cursor.fetchone() is None:
            return jsonify({
                "error": "Workout not found"
            }), 404

        query = """
            UPDATE workouts
            SET workout_name = %s,
                workout_date = %s,
                duration_minutes = %s,
                calories_burned = %s,
                notes = %s
            WHERE workout_id = %s
        """

        values = (
            data["workout_name"],
            data["workout_date"],
            data["duration_minutes"],
            data["calories_burned"],
            data["notes"],
            workout_id
        )

        cursor.execute(query, values)
        connection.commit()

        return jsonify({
            "message": "Workout updated successfully",
            "workout_id": workout_id
        })

    finally:
        cursor.close()
        connection.close()

@app.route("/api/workouts/<int:workout_id>", methods=["DELETE"])
def delete_workout(workout_id):
    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            "SELECT workout_id FROM workouts WHERE workout_id = %s",
            (workout_id,)
        )

        if cursor.fetchone() is None:
            return jsonify({
                "error": "Workout not found"
            }), 404

        cursor.execute(
            "DELETE FROM workout_details WHERE workout_id = %s",
            (workout_id,)
        )

        cursor.execute(
            "DELETE FROM workouts WHERE workout_id = %s",
            (workout_id,)
        )

        connection.commit()

        return jsonify({
            "message": "Workout deleted successfully",
            "workout_id": workout_id
        })

    except Exception:
        connection.rollback()
        raise

    finally:
        cursor.close()
        connection.close()
@app.route("/api/body-progress", methods=["POST"])
def add_body_progress():
    data = request.get_json()

    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        query = """
            INSERT INTO body_progress
            (user_id, record_date, weight_kg,
             body_fat_percentage, chest_cm,
             waist_cm, arms_cm, notes)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
        """

        values = (
            data["user_id"],
            data["record_date"],
            data["weight_kg"],
            data["body_fat_percentage"],
            data["chest_cm"],
            data["waist_cm"],
            data["arms_cm"],
            data["notes"]
        )

        cursor.execute(query, values)
        connection.commit()

        return jsonify({
            "message": "Body progress added successfully",
            "progress_id": cursor.lastrowid
        }), 201

    finally:
        cursor.close()
        connection.close()


@app.route("/api/body-progress/<int:progress_id>", methods=["PUT"])
def update_body_progress(progress_id):
    data = request.get_json()

    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        query = """
            UPDATE body_progress
            SET record_date = %s,
                weight_kg = %s,
                body_fat_percentage = %s,
                chest_cm = %s,
                waist_cm = %s,
                arms_cm = %s,
                notes = %s
            WHERE progress_id = %s
        """

        values = (
            data["record_date"],
            data["weight_kg"],
            data["body_fat_percentage"],
            data["chest_cm"],
            data["waist_cm"],
            data["arms_cm"],
            data["notes"],
            progress_id
        )

        cursor.execute(query, values)
        connection.commit()

        return jsonify({
            "message": "Body progress updated successfully",
            "progress_id": progress_id
        })

    finally:
        cursor.close()
        connection.close()
@app.route("/api/body-progress/<int:progress_id>", methods=["DELETE"])
def delete_body_progress(progress_id):
    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            "DELETE FROM body_progress WHERE progress_id = %s",
            (progress_id,)
        )

        if cursor.rowcount == 0:
            return jsonify({
                "error": "Body progress record not found"
            }), 404

        connection.commit()

        return jsonify({
            "message": "Body progress deleted successfully",
            "progress_id": progress_id
        })

    finally:
        cursor.close()
        connection.close()
@app.route("/api/workout-details", methods=["POST"])
def add_workout_detail():
    data = request.get_json()

    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        query = """
            INSERT INTO workout_details
            (workout_id, exercise_id, sets, reps,
             weight_kg, duration_minutes, notes)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
        """

        values = (
            data["workout_id"],
            data["exercise_id"],
            data.get("sets"),
            data.get("reps"),
            data.get("weight_kg"),
            data.get("duration_minutes"),
            data.get("notes")
        )

        cursor.execute(query, values)
        connection.commit()

        return jsonify({
            "message": "Workout exercise added successfully",
            "detail_id": cursor.lastrowid
        }), 201

    finally:
        cursor.close()
        connection.close()


@app.route("/api/workout-details/<int:detail_id>", methods=["PUT"])
def update_workout_detail(detail_id):
    data = request.get_json()

    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            "SELECT detail_id FROM workout_details WHERE detail_id = %s",
            (detail_id,)
        )

        if cursor.fetchone() is None:
            return jsonify({
                "error": "Workout exercise not found"
            }), 404

        query = """
            UPDATE workout_details
            SET sets = %s,
                reps = %s,
                weight_kg = %s,
                duration_minutes = %s,
                notes = %s
            WHERE detail_id = %s
        """

        values = (
            data.get("sets"),
            data.get("reps"),
            data.get("weight_kg"),
            data.get("duration_minutes"),
            data.get("notes"),
            detail_id
        )

        cursor.execute(query, values)
        connection.commit()

        return jsonify({
            "message": "Workout exercise updated successfully",
            "detail_id": detail_id
        })

    finally:
        cursor.close()
        connection.close()

@app.route("/api/workout-details/<int:detail_id>", methods=["DELETE"])
def delete_workout_detail(detail_id):
    connection = get_db_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            "DELETE FROM workout_details WHERE detail_id = %s",
            (detail_id,)
        )

        if cursor.rowcount == 0:
            return jsonify({
                "error": "Workout exercise not found"
            }), 404

        connection.commit()

        return jsonify({
            "message": "Workout exercise deleted successfully",
            "detail_id": detail_id
        })

    finally:
        cursor.close()
        connection.close()

if __name__ == "__main__":
    app.run(debug=True, port=5001)