// ======================================================
// NAVIGATION
// ======================================================

const navButtons = document.querySelectorAll(".nav-btn");
const pages = document.querySelectorAll(".page");

navButtons.forEach(btn => {
    btn.addEventListener("click", () => {

        navButtons.forEach(b => b.classList.remove("active"));
        pages.forEach(p => p.classList.remove("active-page"));

        btn.classList.add("active");

        const target = btn.dataset.target;
        document.getElementById(target)
            .classList.add("active-page");
    });
});

// ======================================================
// FROST FORGE DATABASE
// ======================================================

const chassisDB = {

    plantarum:{
        efficacy:30,
        safety:25
    },

    casei:{
        efficacy:25,
        safety:20
    },

    reuteri:{
        efficacy:28,
        safety:23
    }
};

const adhesionDB = {

    aap:{
        efficacy:20,
        safety:10
    },

    sasg:{
        efficacy:15,
        safety:12
    }
};

const promoterDB = {

    trxb:{
        efficacy:25,
        safety:8
    },

    oxyr:{
        efficacy:18,
        safety:10
    },

    perr:{
        efficacy:15,
        safety:12
    }
};

const cargoDB = {

    cobera:{
        efficacy:10,
        safety:15
    },

    stat6:{
        efficacy:18,
        safety:10
    },

    rela:{
        efficacy:18,
        safety:10
    },

    dual:{
        efficacy:30,
        safety:8
    }
};

const safetyDB = {

    and:{
        efficacy:5,
        safety:30
    },

    kill:{
        efficacy:0,
        safety:35
    },

    temp:{
        efficacy:3,
        safety:25
    }
};

// ======================================================
// FROST FORGE CALCULATOR
// ======================================================

const deployBtn = document.getElementById("deployBtn");

deployBtn.addEventListener("click", () => {

    const chassis =
        document.getElementById("chassis").value;

    const adhesion =
        document.getElementById("adhesion").value;

    const promoter =
        document.getElementById("promoter").value;

    const cargo =
        document.getElementById("cargo").value;

    const safety =
        document.getElementById("safety").value;

    if(
        !chassis ||
        !adhesion ||
        !promoter ||
        !cargo ||
        !safety
    ){
        alert("Please complete all selections.");
        return;
    }

    let efficacy = 0;
    let safetyScore = 0;

    efficacy += chassisDB[chassis].efficacy;
    efficacy += adhesionDB[adhesion].efficacy;
    efficacy += promoterDB[promoter].efficacy;
    efficacy += cargoDB[cargo].efficacy;
    efficacy += safetyDB[safety].efficacy;

    safetyScore += chassisDB[chassis].safety;
    safetyScore += adhesionDB[adhesion].safety;
    safetyScore += promoterDB[promoter].safety;
    safetyScore += cargoDB[cargo].safety;
    safetyScore += safetyDB[safety].safety;

    efficacy = Math.min(efficacy,100);
    safetyScore = Math.min(safetyScore,100);

    let lesionReduction =
        Math.round(
            efficacy * 0.8
            +
            safetyScore * 0.2
        );

    lesionReduction =
        Math.min(lesionReduction,100);

    animateValue(
        "efficacyScore",
        efficacy
    );

    animateValue(
        "safetyScore",
        safetyScore
    );

    animateValue(
        "lesionScore",
        lesionReduction
    );
});

// ======================================================
// NUMBER ANIMATION
// ======================================================

function animateValue(id,target){

    const element =
        document.getElementById(id);

    let current = 0;

    const interval = setInterval(()=>{

        current++;

        if(current >= target){

            element.textContent =
                target + "%";

            clearInterval(interval);

        } else {

            element.textContent =
                current + "%";
        }

    },15);
}

// ======================================================
// EXPRESSION PREDICTOR
// ======================================================

const h2o2Slider =
document.getElementById("h2o2Slider");

const thresholdSelect =
document.getElementById("threshold");

const hillSelect =
document.getElementById("hill");

function hillEquation(H,K,n){

    return (
        Math.pow(H,n)
        /
        (
            Math.pow(K,n)
            +
            Math.pow(H,n)
        )
    );
}

function updateExpressionPredictor(){

    const H =
    parseFloat(h2o2Slider.value);

    const K =
    parseFloat(thresholdSelect.value);

    const n =
    parseFloat(hillSelect.value);

    document.getElementById("h2o2Value")
        .textContent =
        H + " mM";

    const expression =
        hillEquation(H,K,n);

    const activation =
        Math.round(expression * 100);

    document.getElementById("spxPercent")
        .textContent =
        activation + "%";

    document.getElementById("trxbPercent")
        .textContent =
        activation + "%";

    let state = "LOW";

    if(activation > 30)
        state = "MEDIUM";

    if(activation > 70)
        state = "HIGH";

    document.getElementById("sirnaState")
        .textContent = state;

    drawExpressionPlot(K,n,H);
}

function drawExpressionPlot(K,n,currentH){

    const x = [];
    const y = [];

    for(let i=0;i<=10;i+=0.1){

        x.push(i);

        y.push(
            hillEquation(i,K,n) * 100
        );
    }

    Plotly.newPlot(
        "expressionPlot",
        [
            {
                x:x,
                y:y,
                mode:"lines",
                name:"Expression"
            },
            {
                x:[currentH],
                y:[
                    hillEquation(
                        currentH,
                        K,
                        n
                    )*100
                ],
                mode:"markers",
                marker:{
                    size:12
                },
                name:"Current"
            }
        ],
        {
            title:
            "Promoter Response Curve",

            xaxis:{
                title:"H₂O₂ (mM)"
            },

            yaxis:{
                title:"Expression (%)"
            },

            paper_bgcolor:"rgba(0,0,0,0)",

            plot_bgcolor:"rgba(0,0,0,0)",

            font:{
                color:"white"
            }
        }
    );
}

h2o2Slider.addEventListener(
    "input",
    updateExpressionPredictor
);

thresholdSelect.addEventListener(
    "change",
    updateExpressionPredictor
);

hillSelect.addEventListener(
    "change",
    updateExpressionPredictor
);

// ======================================================
// DIGITAL TWIN
// ======================================================

const runBtn =
document.getElementById(
    "runSimulation"
);

runBtn.addEventListener(
    "click",
    runDigitalTwin
);

function runDigitalTwin(){

    const severity =
        document.getElementById(
            "severity"
        ).value;

    const lesion =
        parseFloat(
            document.getElementById(
                "lesionArea"
            ).value
        );

    const dose =
        parseFloat(
            document.getElementById(
                "dose"
            ).value
        );

    const simTime =
        parseInt(
            document.getElementById(
                "simTime"
            ).value
        );

    const time = [];

    const h2o2 = [];
    const sirna = [];
    const lesionCurve = [];
    const relaCurve = [];

    let initialStress =
        severity === "severe"
        ? 100
        : 70;

    for(let t=0;t<=simTime;t++){

        time.push(t);

        const stress =
            initialStress *
            Math.exp(-0.03*t);

        h2o2.push(stress);

        const expression =
            100 *
            (
                1 -
                Math.exp(
                    -dose/100 *
                    t/50
                )
            );

        sirna.push(expression);

        const rela =
            100 *
            Math.exp(
                -expression/100 *
                t/80
            );

        relaCurve.push(rela);

        const lesionSize =
            lesion *
            Math.exp(
                -expression/100 *
                t/120
            );

        lesionCurve.push(
            lesionSize
        );
    }

    const finalReduction =
        (
            (
                lesion -
                lesionCurve[
                    lesionCurve.length-1
                ]
            )
            /
            lesion
        ) * 100;

    document.getElementById(
        "finalH2O2"
    ).textContent =
    h2o2[h2o2.length-1]
        .toFixed(1);

    document.getElementById(
        "finalSPX"
    ).textContent =
    sirna[sirna.length-1]
        .toFixed(0)
        + "%";

    document.getElementById(
        "finalLesion"
    ).textContent =
    lesionCurve[
        lesionCurve.length-1
    ].toFixed(2)
    + " cm²";

    document.getElementById(
        "finalReduction"
    ).textContent =
    finalReduction
        .toFixed(1)
        + "%";

    drawTwinPlots(
        time,
        h2o2,
        sirna,
        lesionCurve,
        relaCurve
    );
}

function drawTwinPlots(
    time,
    h2o2,
    sirna,
    lesionCurve,
    relaCurve
){

    const layout = {

        paper_bgcolor:
        "rgba(0,0,0,0)",

        plot_bgcolor:
        "rgba(0,0,0,0)",

        font:{
            color:"white"
        }
    };

    Plotly.newPlot(
        "h2o2Plot",
        [
            {
                x:time,
                y:h2o2,
                mode:"lines",
                name:"H₂O₂"
            }
        ],
        {
            ...layout,
            title:"Oxidative Stress"
        }
    );

    Plotly.newPlot(
        "sirnaPlot",
        [
            {
                x:time,
                y:sirna,
                mode:"lines",
                name:"siRNA"
            }
        ],
        {
            ...layout,
            title:"siRNA Production"
        }
    );

    Plotly.newPlot(
        "lesionPlot",
        [
            {
                x:time,
                y:lesionCurve,
                mode:"lines",
                name:"Lesion"
            }
        ],
        {
            ...layout,
            title:"Lesion Area"
        }
    );

    Plotly.newPlot(
        "relaPlot",
        [
            {
                x:time,
                y:relaCurve,
                mode:"lines",
                name:"RelA"
            }
        ],
        {
            ...layout,
            title:"RelA Activity"
        }
    );
}

// ======================================================
// INITIALIZE
// ======================================================

updateExpressionPredictor();

// Digital Twin plots are inside a hidden page — only run
// once the user navigates there and clicks Run Simulation.
// Calling runDigitalTwin() on load would give Plotly a
// zero-size container and produce broken charts.