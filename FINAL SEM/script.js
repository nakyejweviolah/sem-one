function bookhere(event) {
    let name =document.getElementById("name").value;
    let email =document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let destination =document.getElementById("destination").value;
    let departure =document.getElementById("departure").value;
    let returnDate = document.getElementById("returnDate").value;
     let travelers =document.getElementById("travelers").value;
    let travelType =document.getElementById("travelType").value;
    let message = document.getElementById("message").value;
      let emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0.-9.-]+\.[a-zA-Z]{2,6}$/;


    if(name ==""){
        document.getElementById("nameError").innerHTML ="Please Enter Your Fullname";
        return false;
    }

     if(email ==""){
        document.getElementById("emailError").innerHTML ="Please Enter Your email";
        return false;
    }


   if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerHTML = "Please enter a valid Email Address!";
        return false;
    }


     if(phone ==""){
        document.getElementById("phoneError").innerHTML ="Please Enter Your Contact";
        return false;
    }


    if(phone.length !==10) {
        document.getElementById("phoneError").innerHTML ="The phone number should have 10 digits";
        return false;
    }


     if(destination ==""){
        document.getElementById("destinationError").innerHTML ="Please select Your destinaton ";
        return false;
    } 
    else {
        document.getElementById("destinationError").innerHTML = "";
    }



    if(departure ==""){
        document.getElementById("departureError").innerHTML ="Please select Your Departure date";
        return false;
    }
    let today = new Date ();
    today.setHours(0,0,0,0);

 if (new Date(departure) < today) {
        document.getElementById("departureError").innerHTML = "Departure date can't be before current  date";
        return false;
    }




     if(returnDate ==""){
        document.getElementById("returnDateError").innerHTML ="Please select Your Return date";
        return false;
    }
    if (new Date(returnDate) < new Date(departure)) {
        document.getElementById("returnDateError").innerHTML = "Return date can't be before departure date";
        return false;
    }
     if(travelers ==""){
        document.getElementById("travelersError").innerHTML ="Please select the Number of travelers ";
        return false;
    }
     if(travelType ==""){
        document.getElementById("travelTypeError").innerHTML ="Please select the Travel type ";
        return false;
    
    }
     if(message ==""){
        document.getElementById("messageError").innerHTML ="Please fill in this field";
        return false;
    }
      else {
        alert("Booking successful!")
        return true;
    }
}


function searchDestination() {
    let destination = document.getElementById("quickDestination").value;
    let date = document.getElementById("quickDate").value;
    let travelers = document.getElementById("quickTravelers").value;



    if (destination ==""){
        alert("Please Choose a Destination");
        return false;
    }

      if (date ==""){
        alert("Please Choose a Date");
        return false;
    }
      if (travelers ==""){
        alert("Please Choose the Number of travelers");
        return false;
    }
    window.location.href = "book now.html?destination=" +destination;


}
