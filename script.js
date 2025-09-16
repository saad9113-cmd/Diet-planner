document.getElementById("dietForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let weight = parseFloat(document.getElementById("weight").value);
  let height = parseFloat(document.getElementById("height").value) / 100;
  let age = parseInt(document.getElementById("age").value);
  let gender = document.getElementById("gender").value;
  let goal = document.getElementById("goal").value;

  // BMI calculation
  let bmi = (weight / (height * height)).toFixed(2);

  // BMR calculation (Mifflin-St Jeor Equation)
  let bmr;
  if (gender === "male") {
    bmr = 10 * weight + 6.25 * (height * 100) - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * (height * 100) - 5 * age - 161;
  }

  // Adjust calories based on goal
  let calories;
  if (goal === "loss") {
    calories = bmr - 500;
  } else if (goal === "gain") {
    calories = bmr + 500;
  } else {
    calories = bmr;
  }

  // Protein recommendation (1.6g per kg of body weight)
  let protein = (1.6 * weight).toFixed(1);

  // Sample diet plan
  let dietPlan;
  if (goal === "loss") {
    dietPlan = "Focus on high protein, vegetables, whole grains. Avoid junk food.";
  } else if (goal === "gain") {
    dietPlan = "Eat calorie-dense foods: nuts, milk, eggs, rice, chicken.";
  } else {
    dietPlan = "Balanced diet with carbs, proteins, and healthy fats.";
  }

  // Display results
  document.getElementById("result").innerHTML = `
    <h3>Your Results</h3>
    <p><strong>BMI:</strong> ${bmi}</p>
    <p><strong>Calories Needed:</strong> ${calories.toFixed(0)} kcal/day</p>
    <p><strong>Protein Intake:</strong> ${protein} g/day</p>
    <p><strong>Suggested Diet:</strong> ${dietPlan}</p>
  `;
});
