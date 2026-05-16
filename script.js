let statDiv = document.getElementById("stats");
let skinDiv = document.getElementById("skins");

function search(gamemode){
    let that = document.getElementById("text")
    statDiv.innerHTML = ""
    skinDiv.innerHTML = ""

    console.log(that.value)
    fetch("https://hackingtonsapiproxy.herokuapp.com/"+"https://api.minecraftservices.com/minecraft/profile/lookup/name/"+that.value)
    .then(function (response){
        return response.json();
    })
    .then(function(data){
        let statName = document.createElement("h1");
        statName.id = "statsTitle";
        statName.innerHTML = data.name+"'s Stats:";
        statDiv.append(statName);

        console.log(data);
        fetch(
            "https://hackingtonsapiproxy.herokuapp.com/" +
            "https://api.hypixel.net/v2/player?uuid="+data.id, {
                 headers: {
                    "API-Key": "d4066650-21f5-49fa-b4ad-05d597985e35"
                }
            }
        )
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            console.log(data.player.stats);
            console.log(data);
            if (gamemode == "bedwars"){
                getBedwarsStats(data.player.stats.Bedwars);
            }else{
                getBuildBattleStats(data.player.stats.BuildBattle);
            }
            
        });

        let skin = document.createElement("img")
        skin.src = "https://render.crafty.gg/2dsvg/frontfull/"+data.id
        skin.id = "skin"
        skinDiv.append(skin)

    })    
}

function getBedwarsStats(data){
    console.log(data);

    let stats = [
        "Kills",
        "Final Kills",
        "Deaths",
        "Final Deaths",
        "Wins",
        "Win Streak",
    ];

    let statValues = [
        data.kills_bedwars,
        data.final_kills_bedwars,
        data.deaths_bedwars,
        data.final_deaths_bedwars,
        data.wins_bedwars,
        data.winstreak,
    ];

    for (let i=0; i < stats.length; i++){
        let stat = document.createElement('p');
        stat.innerHTML = stats[i] + ": " + statValues[i];
        statDiv.append(stat);
        if (statValues[i] == undefined){
            stat.innerHTML = stats[i] + ": 0";
        }
    }
}

function getBuildBattleStats(data){
    console.log(data);

    let stats = [
        "Total Coins",
        "Weekly Coins",
        "Monthly Coins",
        "Games Played",
        "Total Votes",
    ];

    let statValues = [
        data.coins,
        data.weekly_coins_b,
        data.monthly_coins_a,
        data.games_played,
        data.total_votes,
    ];

    for (let i=0; i < stats.length; i++){
        let stat = document.createElement('p');
        stat.innerHTML = stats[i] + ": " + statValues[i];
        statDiv.append(stat);
        if (statValues[i] == undefined){
            stat.innerHTML = stats[i] + ": 0";
        }
    }
}
