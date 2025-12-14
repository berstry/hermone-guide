
function getAdvice(){
    const day = Number(document.getElementById("cycleDay").value));
    const mood = document.getElementById("mood").value;
    const pain = document.getElementById("pain").value;

    if (day === "" || mood === "" || pain === "") {
    document.getElementById("output").innerText = 
            "Please fill in your cycle day, mood, and pain level.";
        return;
    }

    let message = "";
    let hormone = "";

    if (day >= 1 && day <= 5){
        hormone = "Low estrogen & progesterone";
        message = "Menstrual phase: Rest more, do light study, and manage cramps with heat and hydration.";
    } else if (day >= 6 && day <= 13) {
        hormone = "Rising estrogen";
        message = "Follicular phase: Estrogen rising. Great time to study, learn new things, and plan.";
    } else if (day >= 14 && day <= 16) {
        hormone = "Peak estrogen";
        message = "Ovulation phase: High energy and confidence. good for presentations and teamwork.";
    } else if (day >= 17 && day <= 28) {
        hormone = "Progesterone dominant";
        message = "Luteal phase: Progesterone dominant. Focus on revision, routine tasks, and self-care.";
    } else {
        message = "Please enter a valid cycle day between 1 and 28.";
    }


    
    let painAdvice = "";

    if (pain === "mild"){
        painAdvice = "Try light stretching, warm drinks, and hydration.";
    } else if (pain === "moderate") {
        painAdvice = "Use a heating pad, gentle movement, and rest breaks.";
    } else if (pain === "severe"){
        painAdvice = "Rest, use pain relief if needed, and consider medical advice";
    }

    let studyAdvice = "";

    if (day >= 6 && day <= 16) {
        studyAdvice = "Ideal for heavy study, problem solving, and learning new topics.";
    } else if (day >= 17 && day <= 28){
        studyAdvice = "Best for revision, summaries, and low-pressure tasks.";
    } else {
        studyAdvice = "Focus on light study, rest, and self-care.";
    }

    let tasks = "";
    if (day >= 6 && day <= 16) {
        tasks = "- Study new topics\n- Problem solving\n- Group discussion\n- Planning ahead";
    } else if (day >= 17 && day <= 28){
        tasks = "- Revision\n- Summarizing notes\n- Routine assignment\n- Light reading";
    } else {
        tasks = "- Rest\n- Journaling\n- Light review\n- Self-care activities";
    }
    
    
    document.getElementById("output").innerText = 
    "🧬Dominant hormones: \n" + hormone + "\n\n" + 
    "🧠Focus & productivity:\n" + message + "\n\n" + 
    "📚Study advice:\n" + studyAdvice + "\n\n" + 
    "✅Suggested tasks today:\n" + tasks + "\n\n" +
    "💊Cramps management" + painAdvice;


}