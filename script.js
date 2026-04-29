alert("JS working");
function generate() {
    let subjects = document.getElementById("subjects").value.split(",").map(s => s.trim());
    let faculty = document.getElementById("faculty").value.split(",").map(f => f.trim());
    let slots = document.getElementById("slots").value.split(",").map(t => t.trim());

    let days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    let output = "<table border='1'><tr><th>Time</th>";

    // Header
    for (let d of days) {
        output += "<th>" + d + "</th>";
    }
    output += "</tr>";

    let index = 0;

    // Faculty workload tracking
    let facultyCount = {};
    for (let f of faculty) {
        facultyCount[f] = { Mon:0, Tue:0, Wed:0, Thu:0, Fri:0, Sat:0 };
    }

    for (let i = 0; i < slots.length; i++) {
        output += "<tr>";
        output += "<td>" + slots[i] + "</td>";

        for (let j = 0; j < days.length; j++) {
            let subject = subjects[index % subjects.length];
            let teacher = faculty[index % faculty.length];

            // count workload
            facultyCount[teacher][days[j]]++;

            output += "<td>" + subject + "<br>(" + teacher + ")</td>";
            index++;
        }

        output += "</tr>";
    }

    output += "</table>";

    // Faculty summary
    let summary = "<h3>Faculty Workload</h3>";

    for (let f in facultyCount) {
        summary += "<b>" + f + "</b>: ";
        for (let d of days) {
            summary += d + " → " + facultyCount[f][d] + " classes, ";
        }
        summary += "<br><br>";
    }

    document.getElementById("output").innerHTML = output + summary;
}
