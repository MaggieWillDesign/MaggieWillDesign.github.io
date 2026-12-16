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

    // Use a switch statement to handle different parameter values test 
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



        case parameterValues['hello'] === 'Leverege':
            message = "Welcome " + parameterValues['hello'] + " your password is 377";


            break; 

        case parameterValues['hello'] === 'Included':
            message = "Welcome " + parameterValues['hello'] + " Health your password is 495";
            break; 

     



        case parameterValues['hello'] === 'Apple':
            message = "Welcome " + parameterValues['hello'] + " your password is 718";
            break; 

        case parameterValues['hello'] === 'Samsara':
            message = "Welcome " + parameterValues['hello'] + " your password is 942";
            break; 





        case parameterValues['hello'] === 'AT&T':
            message = "Welcome " + parameterValues['hello'] + " your password is 117";
            break; 

        // case parameterValues['hello'] === 'Mood':
        //     message = "Welcome " + parameterValues['hello'] + " your password is 207";
        //     break; 




        case parameterValues['hello'] === 'Allstate':
            message = "Welcome " + parameterValues['hello'] + " your password is 210";
            break; 



     


  
        case parameterValues['hello'] === 'Aquent':
            message = "Welcome " + parameterValues['hello'] + " your password is xyz";
            break; 



        case parameterValues['hello'] === 'Target':
            message = "Welcome " + parameterValues['hello'] + " your password is 100";
            break; 

        case parameterValues['hello'] === 'Techcyte':
            message = "Welcome " + parameterValues['hello'] + " your password is 122";
            break; 



        case parameterValues['hello'] === 'YouTube':
            message = "Welcome " + parameterValues['hello'] + " your password is 139";
            break; 


        // case parameterValues['hello'] === 'Kforce':
        //     message = "Welcome " + parameterValues['hello'] + " your password is 212";
        //     break; 


        // case parameterValues['hello'] === 'CyberCoders':
        //     message = "Welcome " + parameterValues['hello'] + " your password is 762";
        //     break; 

        // case parameterValues['hello'] === 'CareerCircle':
        //     message = "Welcome " + parameterValues['hello'] + " your password is 333";
        //     break; 

        case parameterValues['hello'] === 'Tek':
            message = "Welcome " + parameterValues['hello'] + " Systems your password is 333";
            break; 



        case parameterValues['hello'] === 'Harness':
            message = "Welcome " + parameterValues['hello'] + " your password is 441";
            break; 

     

        case parameterValues['hello'] === 'Skechers':
            message = "Welcome " + parameterValues['hello'] + " your password is 274";
            break; 


            // this is the same as techcyte pass due to f up keep in mind 
        // case parameterValues['hello'] === 'ChroniCare':
        //     message = "Welcome " + parameterValues['hello'] + " your password is 999";
        //     break; 

        // case parameterValues['hello'] === 'Catchafire':
        //     message = "Welcome " + parameterValues['hello'] + " your password is Give";
        //     break; 

        case parameterValues['hello'] === 'Techfleet':
            message = "Welcome " + parameterValues['hello'] + " your password is Give";
            break; 


        case parameterValues['hello'] === 'Empower':
            message = "Welcome " + parameterValues['hello'] + " your password is 427";
            break; 


        case parameterValues['hello'] === 'Reddit':
            message = "Welcome " + parameterValues['hello'] + " your password is 638";
            break; 

        case parameterValues['hello'] === 'FedEx':
            message = "Welcome " + parameterValues['hello'] + " your password is 159";
            break; 

      


        case parameterValues['hello'] === 'Bath':
            message = "Welcome " + parameterValues['hello'] + " &Body Works your password is 347";
            break; 

        case parameterValues['hello'] === 'Atlas':
            message = "Welcome " + parameterValues['hello'] + " Obscura your password is 794";
            break; 



        case parameterValues['hello'] === 'Teal':

            message = "Welcome " + parameterValues['hello'] + " your password is 821";
            document.getElementById('city').innerHTML = 'Colorado Springs,';
            document.getElementById('state').innerHTML = 'Colorado 80920';
            document.getElementById('phone').innerHTML = '720.625.2288';

            break; 

     


        case parameterValues['hello'] === 'Meta':
            message = "Welcome " + parameterValues['hello'] + " your password is 291";
            break; 


        case parameterValues['hello'] === 'Quince':
            message = "Welcome " + parameterValues['hello'] + " your password is 959";
            break; 

   
        case parameterValues['hello'] === 'LMI':
            message = "Welcome " + parameterValues['hello'] + " your password is 128";
            break; 


        case parameterValues['hello'] === 'Microsoft':
            message = "Welcome " + parameterValues['hello'] + " your password is 402";
            break; 

        case parameterValues['hello'] === 'GAP':
            message = "Welcome " + parameterValues['hello'] + " your password is 695";
            break; 

        case parameterValues['hello'] === 'Gap':
            message = "Welcome " + parameterValues['hello'] + " your password is 695";
            break; 




        case parameterValues['hello'] === 'Ro':
            message = "Welcome " + parameterValues['hello'] + " your password is 789";
            break; 

        case parameterValues['hello'] === 'Henkel':
            message = "Welcome " + parameterValues['hello'] + " your password is 415";
            break; 

        case parameterValues['hello'] === 'Starbucks':
            message = "Welcome " + parameterValues['hello'] + " your password is 240";
            break; 
 

        case parameterValues['hello'] === 'Marqeta':
            message = "Welcome " + parameterValues['hello'] + " your password is 561";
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
        const directory = "3372/";

        switch (password) {
            // Group1: Goes to PD CS
        
    
       
            

            // client label - Teal
            case "821":
       

       
           
     
                 redirectLink = directory + "25pdcs/work.html"
                 break;

            // Group 1.5: Goes to PD Denver


       


                redirectLink = directory + "24pdd/work.html"
                break;


        

            // Group2: Goes to Digital Design ver

       
            
            // client - Quince
            case "959":

            
            // client - Henkel
            case "415":




                redirectLink = directory + "25digital/work.html"
                break;

            // Group3: Goes to Senior Digital + Product Design ver
         
       
            
                // redirectLink = directory + "24srpdd/work.html" 
               
            //     break;

            // Group4: Goes to UX ver
         
          
            // client label - State Farm
            case "570":
    

            // client label - UBS
            case "288":
       
   
            // client label - GAP
            case "695":
       

            // client label - Allstate
            case "210":

            // client label - LMI
            case "128":


            // client label - Workiva
            case "R8848":


            // client label - AWS conference
            case "AWS":


     
            // client - CareerCircle & TEK systems
            case "333":


            // client - Skechers
            case "274":
          
    
    
                redirectLink = directory + "25ux/work.html"
                break;

            // Group5: Goes to Product Design ver
          
      
           
            // client label - Pinterest
            case "257":
           
            // client label - Leverege
            case "377":
            // client label - Apple
            case "718":
       
            // client label - Microsoft
            case "402":
    

            // client label - Marqeta
            case "561":


            // client label - CyberCoders
            case "762":



            // client label - CatchaFire & Techfleet
            case "Give":

            // client label - Harness
            case "441":

        
      
        
    
                redirectLink = directory + "25pd/work.html"
               
                break;

            // Group6: Goes to growth product design 
          
                
            // client label - Meta
            case "291":




            // client label - Empower
            case "427":


           

            // client label - Reddit
            case "638":



            // // client label - Mood
            // case "207":

            // client label - Starbucks
            case "240":

            // client label - FedEx
            case "159":

          

            // client label - Classic Mags
            case "mags":
            
            // client label - RO
            case "789":


                redirectLink = directory + "25srpdg/work.html"

                break;

            // Group: Goes to Product Design Contract or Freelance

         

            // client label - Atlas Obscura
            case "794":


                redirectLink = directory + "25pdfl/work.html"

                break;
            
            // Group: Goes to Visual Design
        
    
            // client label  -  CVS
            case "R019":



            // client label - Capital Group
            case "379":



       
                redirectLink = directory + "25visd/work.html"
                break;

            // Group8: Goes to my special version for presentations

            // client label - MJW NEW
          
            case "mjwnew":
       
                
                redirectLink = directory + "25mjw/work.html"
                break;


            // Group9: Digital Designer

            // client label  - 
            case "464":
                
                redirectLink = directory + "25digital/work.html"
                break;

            // Group10: Senior Product Designer
   
 
          
            // client label  - Included Health
            case "495": 

    

            // client label - Samsara
            case "942":

    

            // client label - Cash App
            case "744":

        
                
                redirectLink = directory + "25srpd/work.html"
                break;
            // Group10: Sr UX Designer

     
               


            // client label - AT&T
            case "117":


            // client label - Target
            case "100":

            // client label - Techcyte
            case "122":


            // client label - Bath&Body Works
            case "347":


                
                redirectLink = directory + "25srux/work.html"
                break;



    
          
       
          
            // Add more password cases as needed



        }

        if (redirectLink) {
            // Redirect to the specific link
            window.location.href = redirectLink + "?v=" + Math.random();
        
        } else {
            // Handle the case where the password is not recognized
            contentDiv.textContent = "Incorrect or expired password! Please try again.";
        }
    });
});

