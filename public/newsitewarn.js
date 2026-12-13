if(localStorage.getItem("redirect") == "true"){
  window.location.replace('https://kiwimeowo.net'+window.location.pathname);
} else if ( // Check if user is viewing in Neocities window.location.hostname.includes('nekoweb.org')==false
  (navigator.userAgent.toLowerCase() != 'screenjesus') // Check if it's the Neocities screenshot bot
  && ((localStorage.getItem("redirect") != "false")) // Check if user already seen the warning
  && (sessionStorage.getItem("seenWarnings") != "true")
) {
  var warn = document.createElement("div");
  warn.setAttribute("id", "warn")
  warn.innerHTML=`<section class="wide"><article>
  <h1>You are viewing on my older site!</h1><div class="inner">
  <p>You are currently visiting <mark>kiwimeowo.neocities.org</mark>, which was my old main site. However, I have switched to nekoweb and started using <mark>kiwimeowo.net</mark> as my domain name!</p>
  <p>This site is still fully functional, but I recommend you to start using my main one... If you want to!</p>
  <center><input type="checkbox" id="rember"></input><label for="rember">Remember my decision</label></center>
  <center><button class="coolbutton" onclick="if(rember==true){localStorage.setItem('redirect','true')};window.location.replace('https://kiwimeowo.net'+window.location.pathname);">Ok, take me there!</button>
  <button class="coolbutton" onclick="document.getElementById('warn').remove();if(rember==true){localStorage.setItem('redirect','false')}">I'm fine staying here!</button></center>
  </div></article></section>`;
  document.body.appendChild(warn);
  document.querySelector("#rember").checked=false;
  var rember = false;
  sessionStorage.setItem("seenWarnings","true");
  document.querySelector("#rember").addEventListener("change", function () {
    if(this.checked==false){
      rember = false;
    } else{
      rember = true;
    }
    });
}
