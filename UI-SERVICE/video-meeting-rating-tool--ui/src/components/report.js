import '../css/report.css';


function changeContent() {
    var selector = document.getElementById("past-reports");
    var dynamicContent = document.getElementById("dynamicContent");
    var participantInfo = "<p>Quiz Name: [placeholder]</p><p>Quiz Date: 10/8/2023</p><p>Quiz Score: 88.5%</p>"
    + "<p>Number of meetings attended: 3</p><p>Listener Score: 8.5</p><p>Number of Quizes Taken: 4</p>";
    var presenterInfo = participantInfo + "<p>Presenter Score: 6.5</p><p>Educational Feedback: You need to work on your pacing.</p>";

    // Get the selected value
    var selectedValue = selector.value;

    // Update content based on the selected value
    if (selectedValue !== "unselected") {
        if (selectedValue === "test-participant") {
            dynamicContent.innerHTML = participantInfo;
        }
        else {
            dynamicContent.innerHTML = presenterInfo;
            
        }
    }
    else{
        dynamicContent.innerHTML = "<p></p>";
    }
}
 
const Report = () => {

    return (
        <div className="report-component">
            <h1>View Past Reports</h1>
            <select name="past-reports" id="past-reports" onChange={changeContent}>
                <option value="unselected">(please choose a report)</option>
                <option value="test-participant">test-participant</option>
                <option value="test-presenter">test-presenter</option>
            </select>            
            <div id="dynamicContent" className="dynamicContent">

            </div>
        </div>
    );
}

export default Report;