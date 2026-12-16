// sets Params 

function getParametersByName(names, url) {
    if (!url) {
        url = window.location.href;
    }

    var parameterValues = {};

    names.forEach(function (name) {
        var paramName = name.replace(/[\[\]]/g, '\\$&');
        var regex = new RegExp('[?&]' + paramName + '(=([^&#]*)|&|#|$)');
        var results = regex.exec(url);

        if (results) {
            if (!results[2]) {
                parameterValues[name] = '';
            } else {
                parameterValues[name] = decodeURIComponent(results[2].replace(/\+/g, ' '));
            }
        }
    });

    return parameterValues;
}

function updateTextElement() {
    var parameterNames = ['hello', 'hi', 'source',]; // Add more parameter names as needed
    var parameterValues = getParametersByName(parameterNames);
    var textElement = document.getElementById('textElement');
    var linkElement = document.getElementById('linkElement');
    var message = "";

    // Use a switch statement to handle different parameter values
    switch (true) {
        case parameterValues['source'] === 'Guest':
            linkElement.innerHTML = "Welcome get your password " + '<a style="" href="getpassword.html">here &#8594;</a>';
            break;

        case parameterValues['source'] === 'LinkedIn':
            linkElement.innerHTML = "Welcome guest get your password " + '<a style="" href="getpassword.html">here &#8594;</a>';
            break;

    
        case parameterValues['hello'] === "MJ":
            message = "Welcome " + parameterValues['hello'] + " your password is mags";
            break;


        case parameterValues['hello'] === 'Upwork':
            message = "Welcome " + parameterValues['hello'] + " your password is 999";
            break;

  
        case parameterValues['hello'] === 'Nextdoor':
            message = "Welcome - " + parameterValues['hello'] + ". Your password is 744";
            break;

        case parameterValues['hello'] === 'Aquent':
            message = "Welcome - " + parameterValues['hello'] + ". Your password is 815";
            break;


        case parameterValues['hello'] === 'JohnHart':
            message = "Welcome - " + parameterValues['hello'] + ". Your password is 426";
            break;


        case parameterValues['hello'] === 'USC':
            message = "Welcome - " + parameterValues['hello'] + ". Your password is 711";
            break;


        case parameterValues['hello'] === 'Sanity.io':
            message = "Welcome - " + parameterValues['hello'] + ". Your password is 912";
            break;

        case parameterValues['hello'] === 'IBM':
            message = "Welcome - " + parameterValues['hello'] + ". Your password is 412";
            break;


        case parameterValues['hello'] === 'Crexi':
            message = "Welcome - " + parameterValues['hello'] + ". Your password is 488";
            break;

        case parameterValues['hello'] === 'AppFolio':
            message = "Welcome - " + parameterValues['hello'] + ". Your password is 210";
            break;


    
        // ---- edge cases    
        case parameterValues['hello'] === 'Auction':
            message = "Welcome - " + parameterValues['hello'] + ".com your password is 823";
            break;


        case parameterValues['hello'] === 'Auction.com':
            message = "Welcome - " + parameterValues['hello'] + " your password is 823";
            break;

       

        //GoodFin
        case parameterValues['hello'] === 'GoodFin':
            message = "Welcome " + parameterValues['hello'] + " your password is good807";
            break;


        //TechFleet
        case parameterValues['hello'] === 'Techfleet':
            message = "Welcome " + parameterValues['hello'] + " your password is tf25";
            break;


        //Generic or Friends
        case parameterValues['hello'] === 'LA':
            message = "Welcome " + " your password is 323";
            break;

        case parameterValues['hello'] === 'Los Angeles':
            message = "Welcome " + " your password is 310";
            break;

        // case parameterValues['hello'] === 'Rawr':
        //     message = "Welcome " + parameterValues['hello'] + " Books your password is: Laura";
        //     break;

        default:
            linkElement.innerHTML = "Welcome guest get your password " + '<a style="" href="getpassword.html">here &#8594;</a>';
            break; // Add a default case if needed
    }

    textElement.textContent = message;
}

// end sets Params 

// sets PW

document.addEventListener("DOMContentLoaded", function () {
    const passwordInput = document.getElementById("password-input");
    const submitButton = document.getElementById("submit-button");
    const contentDiv = document.getElementById("content");

    submitButton.addEventListener("click", function () {
        const password = passwordInput.value;

        // GA4 tracking - replace under angolas gtag in your head section of html to initilize 'G-XXXXXXX' with your GA4 tracking ID
        if (typeof gtag === 'function') {
            gtag('event', 'password_used', {
                password: password,
                event_category: 'Portfolio Login',
                event_label: window.location.pathname
            });
            console.log('Password event sent:', password); // For debugging
        }
    
        
        let redirectLink = "";
        const directory = "Zb33m6wL/";

        switch (password) {
            // Group1: Goes to PD CS
            // client label -
            // case "821":
            //  redirectLink = directory + "26pdcs/work.html"
            //  break;

            // Group2: Goes to Creative Director Performance ver
            // client - Truly Free Home
            // case "201":
            //     redirectLink = directory + "26drcd/work-single-x6.html";
            //     break;

            // Group3: Goes to Senior Designer
            // client - XXX
            // case "XXX":
            // redirectLink = directory + "26srdsn/work.html" 
            //     break;

            // Group4: Goes to UX ver
            // client label - XXX
            // case "XXX":
            //     redirectLink = directory + "26ux/work.html";
            //     break;

            // Group5: Goes to Product Design ver
            // // client label - XXX
            // case "XXX":
     
            //     redirectLink = directory + "26pd/work.html";
            //     break;

            // Group6: Goes to growth product design 
            // client label - Rawr
            // case "Laura":
            //     redirectLink = directory + "26srpdgr/work.html";
            //     break;


            // Group: Goes to design engineer or full stack product
        
            // client label - Sanity.io
            case "912":
            // client label - IBM
            case "412":
            redirectLink = directory + "26dsneng/work.html";
            break;


            // Group: Goes to Product Design Contract or Freelance
       
    
        
    
            // // client label - Nextdoor
            case "744":
            // // client label - Jonh Hart
            case "426":
            // // client label - USC
            case "711":
       
        

            // // client label - Auction.com
            case "823":


            // // client label - Crexi
            case "488":

            // // client label - AppFolio
            case "210":


            // client label - LA ( Arlet contact)
            case "323":
            // client label - Los Angeles
            case "310":
            // client label - Y Combinator client - goodfin
            case "good807":
            // client label - Mags , me
            case "mags":

                redirectLink = directory + "26pdfl/work.html";
                break;

            // Group: Goes to Visual Design
            // client label  - Aquent
            case "815":
                redirectLink = directory + "26vis/work.html";
                break;

            // Group8: Goes to my special version for presentations
            // client label - MJW NEW
            case "mjwnew":
                redirectLink = directory + "26mjw/work.html";
                break;

            // Group9: Digital Designer
            // client label  - Name
            // case "991":
            //     // redirectLink = directory + "26digital/work.html";
            //     redirectLink = directory + "26digital/work-single-x6.html";
            //     break;

            // Group10: Senior Product Designer Growth
            // // client label -
            // case "":
     
            //     redirectLink = directory + "26srpdgr/work.html";
            //     break;

            // Group10: Sr UX Designer This goes to a Colorado Springs version of site
            // client label - Ent Credit Union
            // case "753":
          
                // redirectLink = directory + "26srux/work.html"
                // break;

            // Group11: Sr Designer
            // client label - Goop
            // case "540":
            //     redirectLink = directory + "26srpd/work.html";
            //     break;

            // Group: Upwork Only
            // client label - Upwork
            case "999":
                redirectLink = directory + "26uwpdfl/work.html";
                break;

            // Group: ATL Sr. PD ( this went to specific city directed pages)
            // client label - Alloy
            case "619":
                redirectLink = directory + "26apdfl/work.html";
                break;

            // Add more password cases as needed
        }

        if (redirectLink) {
            // Redirect to the specific link
            window.location.href = redirectLink + "?v=" + Math.random();
        } else {
            // Handle the case where the password is not recognized
            contentDiv.textContent = "Incorrect or expired password. Please try again.";
        }
    });
});

