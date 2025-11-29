document.querySelector (".Form_1").addEventListener("submit", function(event) {
  event.preventDefault()


 const Name = document.querySelector(".name").value.trim();
 const reason = document.querySelector(".reason").value.trim();

 const PhoneNumber = `2348105655113`;
 const Message = `Hi Klassic, I want to join TAT My name is ${Name} and ${reason}`

 const whatsappURL = `https://wa.me/${PhoneNumber}?text=${encodeURIComponent(Message)}`;
 window.open(whatsappURL, "_blank");
});