const passingMarks = 33;
const history = [];

const nameInput = document.getElementById("name");
const marksInput = document.getElementById("marks");
const errorEl = document.getElementById("error");
const resultEl = document.getElementById("result");
const historyEl = document.getElementById("history");
const checkBtn = document.getElementById("check");
const clearBtn = document.getElementById("clear");

function getGrade(marks) {
    if (marks >= 85) return "A";
    if (marks >= 70) return "B";
    if (marks >= 55) return "C";
    if (marks >= passingMarks) return "D";
    return "F";
}

function getRemark(grade) {
    switch (grade) {
        case "A":
            return "Excellent work";
        case "B":
            return "Good job";
        case "C":
            return "Fair effort";
        case "D":
            return "Barely passed";
        default:
            return "Needs improvement";
    }
}

function showResult(student) {
    resultEl.classList.remove("pass", "fail");
    resultEl.classList.add(student.passed ? "pass" : "fail");

    resultEl.innerHTML = `
        <p><strong>${student.name}</strong> — ${student.marks}/100</p>
        <p>Grade: <strong>${student.grade}</strong> (${student.passed ? "Pass" : "Fail"})</p>
        <p>${student.remark}</p>
    `;
}

function renderHistory() {
    historyEl.innerHTML = "";

    for (const item of history) {
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${item.name} (${item.grade})</span>
            <span>${item.marks}/100 · ${item.passed ? "Pass" : "Fail"}</span>
        `;
        historyEl.appendChild(li);
    }
}


checkBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const rawMarks = marksInput.value.trim();
    const marks = Number(rawMarks);

    errorEl.textContent = "";

    if (!name) {
        errorEl.textContent = "Please enter a student name.";
        return;
    }

    if (rawMarks === "" || Number.isNaN(marks)) {
        errorEl.textContent = "Marks must be a valid number.";
        return;
    }

    if (marks < 0 || marks > 100) {
        errorEl.textContent = "Marks must be between 0 and 100.";
        return;
    }

    const grade = getGrade(marks);
    const passed = marks >= passingMarks;
    const student = {
        name,
        marks,
        grade,
        passed,
        remark: getRemark(grade),
    };

    history.push(student);
    showResult(student);
    renderHistory();
});

clearBtn.addEventListener("click", () => {
    nameInput.value = "";
    marksInput.value = "";
    errorEl.textContent = "";
    resultEl.innerHTML = "";
    resultEl.classList.remove("pass", "fail");
    nameInput.focus();
});