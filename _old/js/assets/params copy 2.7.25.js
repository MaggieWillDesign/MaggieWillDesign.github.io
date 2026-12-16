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
            // message = parameterValues['source'] + " get your password ";
            // linkElement.innerHTML = "LinkedIn guest get your password " + '<a style="text-decoration: underline;" href="getpassword.html">here</a>';
            linkElement.innerHTML = "Welcome guest get your password " + '<a style="" href="getpassword.html">here &#8594;</a>';
            break;



        case parameterValues['hello'] === 'AEG':
            message = "Welcome " + parameterValues['hello'] + " your password is 447";
            break;


        case parameterValues['hello'] === 'CVS':
            message = "Welcome " + parameterValues['hello'] + " your password is R019";
            break;



        // case parameterValues['hello'] === 'Mood':
        //     message = "Welcome " + parameterValues['hello'] + " your password is 207";
        //     break; 


        case parameterValues['hello'] === 'Aquent':
            message = "Welcome " + parameterValues['hello'] + " your password is xyz";
            break;



        case parameterValues['hello'] === 'YouTube':
            message = "Welcome " + parameterValues['hello'] + " your password is 139";
            break;


        // case parameterValues['hello'] === 'Kforce':
        //     message = "Welcome " + parameterValues['hello'] + " your password is 212";
        //     break; 



        // case parameterValues['hello'] === 'Catchafire':
        //     message = "Welcome " + parameterValues['hello'] + " your password is Give";
        //     break; 

        // case parameterValues['hello'] === 'Techfleet':
        //     message = "Welcome " + parameterValues['hello'] + " your password is Give";
        //     break; 


        case parameterValues['hello'] === 'Reddit':
            message = "Welcome " + parameterValues['hello'] + " your password is 638";
            break;



        case parameterValues['hello'] === 'Bath':
            message = "Welcome " + parameterValues['hello'] + " &Body Works your password is 347";
            break;

        case parameterValues['hello'] === 'Atlas':
            message = "Welcome " + parameterValues['hello'] + " Obscura your password is 794";
            break; 

        case parameterValues['hello'] === 'Headspace':
            message = "Welcome " + parameterValues['hello'] + " your password is 658";
            break;



        // case parameterValues['hello'] === 'Teal':

        //     message = "Welcome " + parameterValues['hello'] + " your password is 821";
        //     document.getElementById('city').innerHTML = 'Colorado Springs,';
        //     document.getElementById('state').innerHTML = 'Colorado 80920';
        //     document.getElementById('phone').innerHTML = '720.625.2288';

        //     break; 




        case parameterValues['hello'] === 'Ro':
            message = "Welcome " + parameterValues['hello'] + " your password is 789";
            break;

        case parameterValues['hello'] === 'Henkel':
            message = "Welcome " + parameterValues['hello'] + " your password is 415";
            break;

        case parameterValues['hello'] === 'Starbucks':
            message = "Welcome " + parameterValues['hello'] + " your password is 240";
            break;


        case parameterValues['hello'] === 'AgelessRx':
            message = "Welcome " + parameterValues['hello'] + " your password is 561";
            break;

        case parameterValues['hello'] === 'Financial':
            message = "Welcome " + parameterValues['hello'] + " Finesse your password is 940";
            break;

        case parameterValues['hello'] === 'Reddit':
            message = "Welcome " + parameterValues['hello'] + " Finesse your password is 643";
            break;

        case parameterValues['hello'] === "Claire's":
            message = "Welcome " + parameterValues['hello'] + " your password is 231";
            break;

        case parameterValues['hello'] === "sleeper":
            message = "Welcome " + parameterValues['hello'] + " your password is 449";
            break;

        case parameterValues['hello'] === "Oleria":
            message = "Welcome " + parameterValues['hello'] + " your password is 824";
            break;

        case parameterValues['hello'] === "Disney":
            message = "Welcome " + parameterValues['hello'] + " your password is 447";
            break;


        case parameterValues['hello'] === "Thrive":
            message = "Welcome " + parameterValues['hello'] + " Causemetics your password is 327";
            break;


        case parameterValues['hello'] === "SketchDeck":
            message = "Welcome " + parameterValues['hello'] + " your password is 939";
            break;

        case parameterValues['hello'] === "Under Armour":
            message = "Welcome " + parameterValues['hello'] + " your password is 974";
            break;


        case parameterValues['hello'] === "Veeva":
            message = "Welcome " + parameterValues['hello'] + " Systems your password is 260";
            break;


        case parameterValues['hello'] === "LanguageLine":
            message = "Welcome " + parameterValues['hello'] + " Solutions your password is 106";
            break;


        case parameterValues['hello'] === "LA Care":
            message = "Welcome " + parameterValues['hello'] + " your password is 300";
            break;


        case parameterValues['hello'] === "HeyGen":
            message = "Welcome " + parameterValues['hello'] + " your password is 814";
            break;

        case parameterValues['hello'] === "IMT":
            message = "Welcome " + parameterValues['hello'] + " your password is 523";
            break;



        case parameterValues['hello'] === "LastPass":
            message = "Welcome " + parameterValues['hello'] + " your password is 450";
            break;


        case parameterValues['hello'] === "goop":
            message = "Welcome " + parameterValues['hello'] + " your password is 540";
            break;

        case parameterValues['hello'] === "Trust":
            message = "Welcome " + parameterValues['hello'] + " & Will your password is 753";
            break;

        case parameterValues['hello'] === "SpringHealth":
            message = "Welcome " + parameterValues['hello'] + " SpringHealth your password is 496";
            break;


        case parameterValues['hello'] === "IPSY":
            message = "Welcome " + parameterValues['hello'] + " your password is 441";
            break;






        // case parameterValues['hello'] === 'TurboTenant':

        //     document.getElementById('city').innerHTML = 'Denver,';
        //     document.getElementById('state').innerHTML = 'Colorado 80205';
        //     document.getElementById('phone').innerHTML = '720.625.2288';
        //     message = "Welcome " + parameterValues['hello'] + " your password is 451";
        //     break; 





        case parameterValues['hello'] === 'AWS':
            message = "Welcome " + parameterValues['hello'] + " contact your password is AWS";
            break;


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

        let redirectLink = "";
        const directory = "8183/";

        switch (password) {
            // Group1: Goes to PD CS


            // client label - 
            // case "821":


            //  redirectLink = directory + "25pdcs/work.html"
            //  break;




            // Group2: Goes to Digital Design ver



            // client - Henkel
            case "415":




                redirectLink = directory + "25digital/work.html"
                break;

            // Group3: Goes to Senior Digital + Product Design ver



            // redirectLink = directory + "24srpdd/work.html" 

            //     break;

            // Group4: Goes to UX ver


            // client label - AWS conference
            case "AWS":


            // client - Financial Finesse
            case "940":

            // client - Claire's
            case "231":

            // client - LanguageLine
            case "106":



                redirectLink = directory + "25ux/work.html"
                break;

            // Group5: Goes to Product Design ver





            // // client label - CatchaFire & Techfleet
            // case "Give":



            // client label - Reddit
            case "643":



                redirectLink = directory + "25pd/work.html"

                break;

            // Group6: Goes to growth product design 



            // client label - Reddit
            case "638":



            // // client label - Mood
            // case "207":

            // client label - Starbucks
            case "240":





            // client label - Classic Mags
            case "mags":

            // client label - RO
            case "789":


            // client label - AgelessRX
            case "914":


            // client label - Headspace
            case "658":


            // client label - HeyGen
            case "814":


                redirectLink = directory + "25srpdgr/work.html"

                break;

            // Group: Goes to Product Design Contract or Freelance


            // // client label - Atlas Obscura
            case "794":

            // client label - Oleria
            case "824":

            // client label - Disney
            case "447":


            // client label - Thrive
            case "327":

            // client label - SketchDeck
            case "939":


            // client label - Under Armour
            case "974":


            // client label - Veeva
            case "260":


            // client label - LastPass
            case "450":


            // client label - SpringHealth
            case "496":


            // client label - IPSY
            case "441":


                redirectLink = directory + "25pdfl/work.html"

                break;

            // Group: Goes to Visual Design



            // client label  -  IMT
            case "523":

            // client label  -  Trust & Will
            case "753":


                redirectLink = directory + "25visd/work.html"
                break;

            // Group8: Goes to my special version for presentations

            // client label - MJW NEW

            case "mjwnew":


                redirectLink = directory + "25mjw/work.html"
                break;


            // Group9: Digital Designer

            // client label  - LA Care
            case "300":

                redirectLink = directory + "25digital/work.html"
                break;

            // Group10: Senior Product Designer



            // client label - Cash App
            case "744":

            // client label - Sleeper
            case "449":



                redirectLink = directory + "25srpd/work.html"
                break;



            // Group10: Sr UX Designer



            // client label - Bath&Body Works
            // case "347":



            //     redirectLink = directory + "25srux/work.html"
            //     break;


            // Group11: Sr Designer


            // client label - Goop
            case "540":


                redirectLink = directory + "25srpd/work.html"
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

