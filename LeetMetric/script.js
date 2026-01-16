document.addEventListener("DOMContentLoaded" , function() {
    
    const searchButton = document.getElementById("search-btn");
    const usernameInput = document.getElementById("user-input");
    const statsContainer = document.querySelector(".stats-container");
    const easyProgressCircle = document.querySelector(".easy-progress");
    const mediumProgressCircle = document.querySelector(".medium-progress");
    const hardProgressCircle = document.querySelector(".hard-progress");
    const easyLabel = document.getElementById("easy-label");
    const mediumLabel = document.getElementById("medium-label");
    const hardLabel = document.getElementById("hard-label");
    const cardStatsContainer = document.querySelector(".stats-card");


    //return true or false based on a regex(regular expression)
    function validateUsername (username) {
        if(username.trim() === "") {
            alert("username should not be empty");
            return false;
        }
        const regex = /^[a-zA-Z0-9_-]{1,15}$/;
        const isMatching = regex.test(username); //this is the regular expression of username on leetcode taken from gpt
        if(!isMatching) {
            alert("Invalid Username")
        }
        return isMatching;
    }

    async function fetchUserDetails(username){
        const url = `https://leetcode-stats-api.herokuapp.com/${username}`
        try {
            searchButton.textContent = "Searching..."
            searchButton.disabled = true;
            

            const response = await fetch(url);
            const data = await response.json();

            if (data.status === "error") {
                throw new Error("User not found");
            }

            console.log("Logging data: ", data);


            displayUserData(data);
        }
        catch(error) {
            statsContainer.innerHTML = `<p>No data found</p>`
        }
        finally {
        searchButton.textContent = "Search";
        searchButton.disabled = false;
        }

    }

    function updateProgress(solved, total, label, circle) {
        const progressDegree = (solved/total)*100;
        circle.style.setProperty("--progress-degree", `${progressDegree}%`);
        label.textContent = `${solved}/${total}`;
        
    }

    function displayUserData(data) {

    updateProgress(data.easySolved, data.totalEasy, easyLabel, easyProgressCircle);

    updateProgress(data.mediumSolved, data.totalMedium, mediumLabel, mediumProgressCircle);

    updateProgress(data.hardSolved, data.totalHard, hardLabel, hardProgressCircle);
    
    const cardsData = [
        { label: "Total Solved", value: data.totalSolved },
        { label: "Easy Solved", value: data.easySolved },
        { label: "Medium Solved", value: data.mediumSolved },
        { label: "Hard Solved", value: data.hardSolved },
    ];

    cardStatsContainer.innerHTML = cardsData.map (
        data =>
            `<div class ="card">
            <h4>${data.label}</h4>
            <p>${data.value}</p>
            </div>`
    ).join("")

    }

    searchButton.addEventListener('click', function() {
        const username = usernameInput.value ;
        console.log("loggin username: ", username);
        if(validateUsername(username)) {
            fetchUserDetails(username);
        }
    })

})

